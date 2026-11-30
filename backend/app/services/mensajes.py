import re
from datetime import datetime
from zoneinfo import ZoneInfo

from sqlalchemy import func, select
from sqlalchemy.orm import Session, selectinload

from app.models import Asistencia, ContactoSocio, MensajeReactivacion, ScoreRiesgo, Socio
from app.models.enums import CategoriaRiesgo


ZONA = ZoneInfo("America/Argentina/Buenos_Aires")
PLANTILLA = re.compile(
    r"^Hola [^,]+, en Gym Maximum (?:hace \d+ días? que no venís|hoy todavía no registramos tu ingreso)\."
    r"(?: Venía .+\.)? Te esperamos para retomar tu rutina\.$"
)


class MensajeNoDisponible(Exception):
    pass


def texto_sugerido(nombre: str, dias: int) -> str:
    if dias == 0:
        situacion = "hoy todavía no registramos tu ingreso"
    elif dias == 1:
        situacion = "hace 1 día que no venís"
    else:
        situacion = f"hace {dias} días que no venís"
    return f"Hola {nombre}, en Gym Maximum {situacion}. Te esperamos para retomar tu rutina."


def sincronizar_mensaje(
    db: Session,
    socio: Socio,
    score: ScoreRiesgo,
    anterior: ScoreRiesgo | None,
    asistencias: list[Asistencia],
) -> None:
    if score.categoria != CategoriaRiesgo.EN_RIESGO.value:
        return
    from app.services.scores import dias_sin_asistir, hoy

    dia = hoy()
    ultima = max((item.fecha_hora for item in asistencias), default=None)
    dias = dias_sin_asistir(socio.fecha_alta, ultima, dia)
    ya_hay = db.scalar(
        select(func.count()).select_from(MensajeReactivacion).where(MensajeReactivacion.socio_id == socio.id)
    )
    cruzo = anterior is None or anterior.categoria != CategoriaRiesgo.EN_RIESGO.value
    if not cruzo and ya_hay:
        return
    db.add(
        MensajeReactivacion(
            socio_id=socio.id,
            score_id=score.id,
            texto=texto_sugerido(socio.nombre, dias),
            fecha_generacion=datetime.now(ZONA),
        )
    )


def ultimo_mensaje(db: Session, socio_id: int) -> MensajeReactivacion | None:
    return db.scalar(
        select(MensajeReactivacion)
        .where(MensajeReactivacion.socio_id == socio_id)
        .order_by(MensajeReactivacion.fecha_generacion.desc(), MensajeReactivacion.id.desc())
    )


def mensaje_vigente(db: Session, socio: Socio) -> MensajeReactivacion | None:
    from app.services.scores import dias_sin_asistir, hoy

    mensaje = ultimo_mensaje(db, socio.id)
    if mensaje is None or not PLANTILLA.match(mensaje.texto):
        return mensaje
    ultima = db.scalar(select(func.max(Asistencia.fecha_hora)).where(Asistencia.socio_id == socio.id))
    texto = texto_sugerido(socio.nombre, dias_sin_asistir(socio.fecha_alta, ultima, hoy()))
    if mensaje.texto != texto:
        mensaje.texto = texto
        db.commit()
        db.refresh(mensaje)
    return mensaje


def regenerar_mensaje(db: Session, gimnasio_id: int, socio_id: int) -> MensajeReactivacion:
    from app.services.scores import dias_sin_asistir, hoy
    from app.services.socios import obtener_socio

    socio = obtener_socio(db, gimnasio_id, socio_id)
    score = db.scalar(
        select(ScoreRiesgo)
        .where(ScoreRiesgo.socio_id == socio.id)
        .options(selectinload(ScoreRiesgo.factores))
        .order_by(ScoreRiesgo.fecha_calculo.desc(), ScoreRiesgo.id.desc())
    )
    if score is None or score.categoria != CategoriaRiesgo.EN_RIESGO.value:
        raise MensajeNoDisponible
    asistencias = list(db.scalars(select(Asistencia).where(Asistencia.socio_id == socio.id)).all())
    ultima = max((item.fecha_hora for item in asistencias), default=None)
    dias = dias_sin_asistir(socio.fecha_alta, ultima, hoy())
    mensaje = MensajeReactivacion(
        socio_id=socio.id,
        score_id=score.id,
        texto=texto_sugerido(socio.nombre, dias),
        fecha_generacion=datetime.now(ZONA),
    )
    db.add(mensaje)
    db.commit()
    db.refresh(mensaje)
    return mensaje


def editar_mensaje(db: Session, gimnasio_id: int, socio_id: int, texto: str) -> MensajeReactivacion:
    from app.services.socios import obtener_socio

    obtener_socio(db, gimnasio_id, socio_id)
    mensaje = ultimo_mensaje(db, socio_id)
    if mensaje is None or not texto.strip():
        raise MensajeNoDisponible
    mensaje.texto = texto.strip()
    db.commit()
    db.refresh(mensaje)
    return mensaje


def listar_contactos(db: Session, gimnasio_id: int, socio_id: int) -> list[ContactoSocio]:
    from app.services.socios import obtener_socio

    obtener_socio(db, gimnasio_id, socio_id)
    return list(
        db.scalars(
            select(ContactoSocio)
            .where(ContactoSocio.socio_id == socio_id)
            .options(selectinload(ContactoSocio.usuario))
            .order_by(ContactoSocio.fecha.desc(), ContactoSocio.id.desc())
        ).all()
    )


def registrar_contacto(
    db: Session,
    gimnasio_id: int,
    socio_id: int,
    usuario_id: int,
    canal: str,
    respondio: bool,
    observacion: str | None,
) -> ContactoSocio:
    from app.services.socios import obtener_socio

    obtener_socio(db, gimnasio_id, socio_id)
    mensaje = ultimo_mensaje(db, socio_id)
    contacto = ContactoSocio(
        socio_id=socio_id,
        mensaje_id=None if mensaje is None else mensaje.id,
        usuario_id=usuario_id,
        fecha=datetime.now(ZONA),
        canal=canal.strip(),
        respondio=respondio,
        observacion=observacion.strip() if observacion else None,
    )
    db.add(contacto)
    db.commit()
    db.refresh(contacto)
    return contacto
