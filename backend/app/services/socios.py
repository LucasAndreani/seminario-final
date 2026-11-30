from datetime import date

from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload

from app.models import Pago, Socio, TipoMembresia
from app.models.enums import EstadoSocio
from app.schemas.socios import SocioCreate, SocioUpdate, TipoMembresiaCreate


class DniDuplicado(Exception):
    pass


class MembresiaInvalida(Exception):
    pass


class SocioNoEncontrado(Exception):
    pass


class ContactoRequerido(Exception):
    pass


class MembresiaSinPago(Exception):
    pass


class PeriodoInvalido(Exception):
    pass


def crear_tipo_membresia(
    db: Session, gimnasio_id: int, datos: TipoMembresiaCreate
) -> TipoMembresia:
    tipo = TipoMembresia(
        gimnasio_id=gimnasio_id,
        nombre=datos.nombre,
        importe_mensual=datos.importe_mensual,
        por_clase=False,
        activa=True,
    )
    db.add(tipo)
    db.commit()
    db.refresh(tipo)
    return tipo


def listar_tipos_membresia(db: Session, gimnasio_id: int) -> list[TipoMembresia]:
    return list(
        db.scalars(
            select(TipoMembresia)
            .where(TipoMembresia.gimnasio_id == gimnasio_id)
            .order_by(TipoMembresia.nombre)
        ).all()
    )


def _membresia_del_gimnasio(
    db: Session, gimnasio_id: int, tipo_id: int, *, solo_activa: bool
) -> TipoMembresia:
    tipo = db.scalar(
        select(TipoMembresia).where(
            TipoMembresia.id == tipo_id,
            TipoMembresia.gimnasio_id == gimnasio_id,
        )
    )
    if tipo is None or (solo_activa and not tipo.activa):
        raise MembresiaInvalida
    return tipo


def _dni_en_uso(db: Session, gimnasio_id: int, dni: str, socio_id: int | None = None) -> bool:
    consulta = select(Socio.id).where(Socio.gimnasio_id == gimnasio_id, Socio.dni == dni)
    if socio_id is not None:
        consulta = consulta.where(Socio.id != socio_id)
    return db.scalar(consulta) is not None


def obtener_socio(db: Session, gimnasio_id: int, socio_id: int) -> Socio:
    socio = db.scalars(
        select(Socio)
        .options(joinedload(Socio.tipo_membresia))
        .where(Socio.id == socio_id, Socio.gimnasio_id == gimnasio_id)
    ).unique().one_or_none()
    if socio is None:
        raise SocioNoEncontrado
    return socio


def crear_socio(db: Session, gimnasio_id: int, usuario_id: int, datos: SocioCreate) -> Socio:
    tipo = _membresia_del_gimnasio(db, gimnasio_id, datos.tipo_membresia_id, solo_activa=True)
    if tipo.por_clase and datos.periodo_hasta != datos.periodo_desde:
        raise PeriodoInvalido
    if _dni_en_uso(db, gimnasio_id, datos.dni):
        raise DniDuplicado
    socio = Socio(
        gimnasio_id=gimnasio_id,
        tipo_membresia_id=tipo.id,
        nombre=datos.nombre,
        apellido=datos.apellido,
        dni=datos.dni,
        telefono=datos.telefono,
        email=datos.email,
        fecha_alta=date.today(),
        estado=EstadoSocio.ACTIVO.value if datos.periodo_hasta >= _hoy() else EstadoSocio.INACTIVO.value,
    )
    db.add(socio)
    db.flush()
    db.add(
        Pago(
            socio_id=socio.id,
            registrado_por=usuario_id,
            importe=datos.importe,
            fecha_pago=datos.fecha_pago,
            periodo_desde=datos.periodo_desde,
            periodo_hasta=datos.periodo_hasta,
            fecha_vencimiento=datos.periodo_hasta,
            tipo_membresia_id=tipo.id,
        )
    )
    db.commit()
    from app.services.scores import recalcular_socio

    recalcular_socio(db, gimnasio_id, socio.id)
    return obtener_socio(db, gimnasio_id, socio.id)


def actualizar_socio(db: Session, gimnasio_id: int, socio_id: int, datos: SocioUpdate) -> Socio:
    socio = obtener_socio(db, gimnasio_id, socio_id)
    cambios = datos.model_dump(exclude_unset=True)
    if "tipo_membresia_id" in cambios:
        tipo = _membresia_del_gimnasio(
            db, gimnasio_id, cambios["tipo_membresia_id"], solo_activa=True
        )
        socio.tipo_membresia_id = tipo.id
        socio.tipo_membresia = tipo
    if "dni" in cambios and _dni_en_uso(db, gimnasio_id, cambios["dni"], socio.id):
        raise DniDuplicado
    for campo in ("nombre", "apellido", "dni", "telefono", "email", "estado"):
        if campo in cambios:
            setattr(socio, campo, cambios[campo])
    if socio.estado == EstadoSocio.ACTIVO.value and not _vigente(db, socio.id):
        db.rollback()
        raise MembresiaSinPago
    if not socio.telefono and not socio.email:
        db.rollback()
        raise ContactoRequerido
    db.commit()
    from app.services.scores import recalcular_socio

    recalcular_socio(db, gimnasio_id, socio.id)
    return obtener_socio(db, gimnasio_id, socio.id)


def _hoy():
    from app.services.scores import hoy

    return hoy()


def _vigente(db: Session, socio_id: int) -> bool:
    vencimiento = db.scalar(select(func.max(Pago.fecha_vencimiento)).where(Pago.socio_id == socio_id))
    return vencimiento is not None and vencimiento >= _hoy()


def mapa_vencimientos(db: Session, socio_ids: list[int]) -> dict[int, date]:
    if not socio_ids:
        return {}
    filas = db.execute(
        select(Pago.socio_id, func.max(Pago.fecha_vencimiento))
        .where(Pago.socio_id.in_(socio_ids))
        .group_by(Pago.socio_id)
    ).all()
    return {socio_id: vencimiento for socio_id, vencimiento in filas}


def listar_socios(db: Session, gimnasio_id: int) -> list[Socio]:
    return list(
        db.scalars(
            select(Socio)
            .options(joinedload(Socio.tipo_membresia))
            .where(Socio.gimnasio_id == gimnasio_id)
            .order_by(Socio.apellido, Socio.nombre)
        )
        .unique()
        .all()
    )
