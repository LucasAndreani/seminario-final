from collections import defaultdict
from datetime import date, datetime, timedelta
from decimal import Decimal, ROUND_HALF_UP
from zoneinfo import ZoneInfo

from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload

from app.models import Asistencia, Configuracion, FactorScore, Pago, ScoreRiesgo, Socio
from app.services.mensajes import sincronizar_mensaje
from app.models.enums import CategoriaRiesgo, EstadoSocio, TendenciaAsistencia

ZONA = ZoneInfo("America/Argentina/Buenos_Aires")
CLAVE_UMBRAL = "dias_inactividad"
CLAVE_CAPACIDAD = "capacidad"
CAPACIDAD_INICIAL = 50


def ahora() -> datetime:
    return datetime.now(ZONA)


def hoy() -> date:
    return ahora().date()


def _local(momento: datetime) -> datetime:
    if momento.tzinfo is None:
        return momento.replace(tzinfo=ZONA)
    return momento.astimezone(ZONA)


def _umbral(db: Session, gimnasio_id: int) -> int:
    fila = db.scalar(
        select(Configuracion).where(
            Configuracion.gimnasio_id == gimnasio_id,
            Configuracion.clave == CLAVE_UMBRAL,
        )
    )
    if fila is None:
        fila = Configuracion(gimnasio_id=gimnasio_id, clave=CLAVE_UMBRAL, valor="10")
        db.add(fila)
        db.flush()
    try:
        return max(1, int(fila.valor))
    except ValueError:
        return 10


def estado_cuenta(vencimiento: date | None, dia: date | None = None) -> str:
    dia = dia or hoy()
    if vencimiento is None:
        return "Sin pagos"
    if vencimiento < dia:
        return "Vencido"
    return "Al día"


def dias_sin_asistir(fecha_alta: date, ultima: datetime | None, dia: date | None = None) -> int:
    dia = dia or hoy()
    if ultima is None:
        return max(0, (dia - fecha_alta).days)
    return max(0, (dia - _local(ultima).date()).days)


def texto_asistencia(fecha_alta: date, ultima: datetime | None, dia: date | None = None) -> str:
    dia = dia or hoy()
    dias = dias_sin_asistir(fecha_alta, ultima, dia)
    if ultima is not None and _local(ultima).date() == dia:
        return "Vino hoy"
    if ultima is None:
        return "Todavía no vino"
    if dias == 1:
        return "Hace 1 día que no viene"
    return f"Hace {dias} días que no viene"


def mapa_ultimas(db: Session, gimnasio_id: int) -> dict[int, datetime]:
    filas = db.execute(
        select(Asistencia.socio_id, func.max(Asistencia.fecha_hora))
        .join(Socio, Socio.id == Asistencia.socio_id)
        .where(Socio.gimnasio_id == gimnasio_id)
        .group_by(Asistencia.socio_id)
    ).all()
    return {socio_id: momento for socio_id, momento in filas}


def _vencimientos(db: Session, socio_ids: list[int]) -> dict[int, date]:
    if not socio_ids:
        return {}
    filas = db.execute(
        select(Pago.socio_id, func.max(Pago.fecha_vencimiento))
        .where(Pago.socio_id.in_(socio_ids))
        .group_by(Pago.socio_id)
    ).all()
    return {socio_id: vencimiento for socio_id, vencimiento in filas}


def _ultimos(db: Session, gimnasio_id: int) -> dict[int, ScoreRiesgo]:
    filas = db.scalars(
        select(ScoreRiesgo)
        .join(Socio, Socio.id == ScoreRiesgo.socio_id)
        .where(Socio.gimnasio_id == gimnasio_id)
        .order_by(ScoreRiesgo.fecha_calculo.desc(), ScoreRiesgo.id.desc())
    ).all()
    ultimos: dict[int, ScoreRiesgo] = {}
    for fila in filas:
        ultimos.setdefault(fila.socio_id, fila)
    return ultimos


def _texto_semanal(promedio: Decimal) -> str:
    if promedio == promedio.to_integral_value():
        cantidad = int(promedio)
        return f"{cantidad} vez por semana" if cantidad == 1 else f"{cantidad} veces por semana"
    return f"{promedio:.1f}".replace(".", ",") + " veces por semana"


def _frecuencia(asistencias: list[Asistencia], momento: datetime, dia: date) -> tuple[int, int, Decimal, str]:
    reciente_desde = momento - timedelta(days=14)
    previo_desde = momento - timedelta(days=28)
    reciente = 0
    previo = 0
    primera: datetime | None = None
    for item in asistencias:
        instante = _local(item.fecha_hora)
        if primera is None or instante < primera:
            primera = instante
        if instante >= reciente_desde:
            reciente += 1
        elif instante >= previo_desde:
            previo += 1
    if not asistencias or primera is None:
        return reciente, previo, Decimal("0.00"), _texto_semanal(Decimal("0"))
    semanas = max(Decimal(1), Decimal((dia - primera.date()).days) / Decimal(7))
    promedio = (Decimal(len(asistencias)) / semanas).quantize(Decimal("0.1"))
    detalle = _texto_semanal(promedio)
    reciente_semanal = Decimal(reciente) / Decimal(2)
    if len(asistencias) < 4 and promedio < Decimal("0.5"):
        return reciente, previo, Decimal("0.00"), detalle
    if reciente_semanal >= promedio:
        return reciente, previo, Decimal("0.00"), detalle
    caida = (promedio - reciente_semanal) / promedio if promedio else Decimal(0)
    aporte = (Decimal(3) * min(caida, Decimal(1))).quantize(Decimal("0.01"))
    return reciente, previo, aporte, detalle


def _construir(
    socio: Socio,
    asistencias: list[Asistencia],
    vencimiento: date | None,
    umbral: int,
    momento: datetime,
) -> ScoreRiesgo:
    dia = _local(momento).date()
    ultima = max((item.fecha_hora for item in asistencias), default=None)
    dias = dias_sin_asistir(socio.fecha_alta, ultima, dia)
    reciente, previo, aporte_frecuencia, detalle_frecuencia = _frecuencia(asistencias, momento, dia)
    aporte_falta = (Decimal(4) * min(Decimal(dias) / Decimal(umbral * 2), Decimal(1))).quantize(Decimal("0.01"))
    cuenta = estado_cuenta(vencimiento, dia)
    if cuenta == "Al día":
        aporte_pago = Decimal("0.00")
    elif cuenta == "Sin pagos":
        aporte_pago = Decimal("1.00")
    elif dias >= umbral:
        aporte_pago = Decimal("3.00")
    else:
        aporte_pago = Decimal("2.00")
    base = aporte_falta + aporte_pago
    if dias >= umbral:
        base = max(base, Decimal(6))
    valor = int((base + aporte_frecuencia).quantize(Decimal("1"), rounding=ROUND_HALF_UP))
    valor = min(10, max(1, valor))
    if socio.estado == EstadoSocio.INACTIVO.value:
        valor = 10
        categoria = CategoriaRiesgo.INACTIVO.value
    elif valor >= 6:
        categoria = CategoriaRiesgo.EN_RIESGO.value
    else:
        categoria = CategoriaRiesgo.ACTIVO.value
    if reciente > previo:
        tendencia = TendenciaAsistencia.SUBIENDO.value
    elif reciente < previo:
        tendencia = TendenciaAsistencia.BAJANDO.value
    else:
        tendencia = TendenciaAsistencia.ESTABLE.value
    return ScoreRiesgo(
        socio_id=socio.id,
        valor=valor,
        categoria=categoria,
        tendencia=tendencia,
        fecha_calculo=momento,
        factores=[
            FactorScore(factor="inasistencia", aporte=aporte_falta, detalle=texto_asistencia(socio.fecha_alta, ultima, dia)),
            FactorScore(factor="pago", aporte=aporte_pago, detalle=cuenta),
            FactorScore(factor="frecuencia", aporte=aporte_frecuencia, detalle=detalle_frecuencia),
        ],
    )


def _aplicar_estado(
    socio: Socio,
    vencimiento: date | None,
    ultima: datetime | None,
    umbral: int,
    dia: date,
) -> bool:
    cubre = vencimiento is not None and vencimiento >= dia
    if cubre:
        if socio.estado == EstadoSocio.VENCIDO.value:
            socio.estado = EstadoSocio.ACTIVO.value
            return True
        return False
    reciente = ultima is not None and dias_sin_asistir(socio.fecha_alta, ultima, dia) < umbral
    vino_sin_cobertura = ultima is not None and (vencimiento is None or _local(ultima).date() > vencimiento)
    por_clase = bool(socio.tipo_membresia.por_clase)
    sigue = reciente and vino_sin_cobertura if por_clase else reciente
    nuevo = EstadoSocio.VENCIDO.value if sigue else EstadoSocio.INACTIVO.value
    if socio.estado == nuevo:
        return False
    socio.estado = nuevo
    return True


def asegurar_scores(db: Session, gimnasio_id: int, *, forzar: bool = False) -> dict[int, ScoreRiesgo]:
    momento = ahora()
    umbral = _umbral(db, gimnasio_id)
    socios = list(
        db.scalars(
            select(Socio)
            .options(joinedload(Socio.tipo_membresia))
            .where(Socio.gimnasio_id == gimnasio_id)
        )
        .unique()
        .all()
    )
    if not socios:
        db.commit()
        return {}
    ids = [socio.id for socio in socios]
    por_socio: dict[int, list[Asistencia]] = defaultdict(list)
    for asistencia in db.scalars(select(Asistencia).where(Asistencia.socio_id.in_(ids))).all():
        por_socio[asistencia.socio_id].append(asistencia)
    vencimientos = _vencimientos(db, ids)
    ultimas = mapa_ultimas(db, gimnasio_id)
    dia = momento.date()
    cambiados: set[int] = set()
    for socio in socios:
        if _aplicar_estado(socio, vencimientos.get(socio.id), ultimas.get(socio.id), umbral, dia):
            cambiados.add(socio.id)
    guardados = _ultimos(db, gimnasio_id)
    limite = momento - timedelta(hours=24)
    for socio in socios:
        anterior = guardados.get(socio.id)
        if socio.id not in cambiados and not forzar and anterior is not None and _local(anterior.fecha_calculo) >= limite:
            continue
        nuevo = _construir(socio, por_socio[socio.id], vencimientos.get(socio.id), umbral, momento)
        db.add(nuevo)
        db.flush()
        sincronizar_mensaje(db, socio, nuevo, anterior, por_socio[socio.id])
    db.commit()
    return _ultimos(db, gimnasio_id)


def recalcular_socio(db: Session, gimnasio_id: int, socio_id: int) -> None:
    momento = ahora()
    umbral = _umbral(db, gimnasio_id)
    socio = db.scalar(
        select(Socio)
        .options(joinedload(Socio.tipo_membresia))
        .where(Socio.id == socio_id, Socio.gimnasio_id == gimnasio_id)
    )
    if socio is None:
        return
    anterior = _ultimos(db, gimnasio_id).get(socio_id)
    asistencias = list(db.scalars(select(Asistencia).where(Asistencia.socio_id == socio_id)).all())
    vencimiento = db.scalar(select(func.max(Pago.fecha_vencimiento)).where(Pago.socio_id == socio_id))
    ultima = max((item.fecha_hora for item in asistencias), default=None)
    _aplicar_estado(socio, vencimiento, ultima, umbral, momento.date())
    nuevo = _construir(socio, asistencias, vencimiento, umbral, momento)
    db.add(nuevo)
    db.flush()
    sincronizar_mensaje(db, socio, nuevo, anterior, asistencias)
    db.commit()


def _capacidad(db: Session, gimnasio_id: int) -> int:
    fila = db.scalar(
        select(Configuracion).where(
            Configuracion.gimnasio_id == gimnasio_id,
            Configuracion.clave == CLAVE_CAPACIDAD,
        )
    )
    if fila is None:
        fila = Configuracion(gimnasio_id=gimnasio_id, clave=CLAVE_CAPACIDAD, valor=str(CAPACIDAD_INICIAL))
        db.add(fila)
        db.flush()
    try:
        return max(1, int(fila.valor))
    except ValueError:
        return CAPACIDAD_INICIAL


def guardar_capacidad(db: Session, gimnasio_id: int, personas: int) -> int:
    if personas < 1:
        raise ValueError
    fila = db.scalar(
        select(Configuracion).where(
            Configuracion.gimnasio_id == gimnasio_id,
            Configuracion.clave == CLAVE_CAPACIDAD,
        )
    )
    if fila is None:
        fila = Configuracion(gimnasio_id=gimnasio_id, clave=CLAVE_CAPACIDAD, valor=str(personas))
        db.add(fila)
    else:
        fila.valor = str(personas)
    db.commit()
    return personas


def guardar_umbral(db: Session, gimnasio_id: int, dias: int) -> int:
    if dias < 1:
        raise ValueError
    fila = db.scalar(
        select(Configuracion).where(
            Configuracion.gimnasio_id == gimnasio_id,
            Configuracion.clave == CLAVE_UMBRAL,
        )
    )
    if fila is None:
        fila = Configuracion(gimnasio_id=gimnasio_id, clave=CLAVE_UMBRAL, valor=str(dias))
        db.add(fila)
    else:
        fila.valor = str(dias)
    db.commit()
    asegurar_scores(db, gimnasio_id, forzar=True)
    return dias


def recalcular_gimnasios(*, forzar: bool = True) -> None:
    from app.core.database import SessionLocal
    from app.models import Gimnasio

    db = SessionLocal()
    try:
        for gimnasio_id in db.scalars(select(Gimnasio.id)).all():
            asegurar_scores(db, gimnasio_id, forzar=forzar)
    finally:
        db.close()
