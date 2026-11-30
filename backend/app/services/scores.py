from collections import defaultdict
from datetime import date, datetime, timedelta
from decimal import Decimal, ROUND_HALF_UP
from zoneinfo import ZoneInfo

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Asistencia, Configuracion, FactorScore, Pago, ScoreRiesgo, Socio
from app.models.enums import CategoriaRiesgo, EstadoSocio, TendenciaAsistencia

ZONA = ZoneInfo("America/Argentina/Buenos_Aires")
CLAVE_UMBRAL = "dias_inactividad"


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
        return "Asistió hoy"
    if ultima is None:
        return "Sin ingresos" if dias == 0 else f"Sin ingresos desde el alta, hace {dias} días"
    return f"Sin asistir hace {dias} días"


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
    ratio = min(Decimal(dias) / Decimal(umbral * 2), Decimal(1))
    aporte_falta = (Decimal(1) + Decimal(6) * ratio).quantize(Decimal("0.01"))
    cuenta = estado_cuenta(vencimiento, dia)
    if cuenta == "Al día":
        aporte_pago = Decimal("0.00")
    elif cuenta == "Sin pagos":
        aporte_pago = Decimal("1.00")
    elif dias >= umbral:
        aporte_pago = Decimal("3.00")
    else:
        aporte_pago = Decimal("2.00")
    valor = int((aporte_falta + aporte_pago).quantize(Decimal("1"), rounding=ROUND_HALF_UP))
    valor = min(10, max(1, valor))
    if socio.estado == EstadoSocio.INACTIVO.value:
        categoria = CategoriaRiesgo.INACTIVO.value
    elif valor >= 6:
        categoria = CategoriaRiesgo.EN_RIESGO.value
    else:
        categoria = CategoriaRiesgo.ACTIVO.value
    reciente_desde = momento - timedelta(days=14)
    previo_desde = momento - timedelta(days=28)
    reciente = 0
    previo = 0
    for item in asistencias:
        instante = _local(item.fecha_hora)
        if instante >= reciente_desde:
            reciente += 1
        elif instante >= previo_desde:
            previo += 1
    if reciente > previo:
        tendencia = TendenciaAsistencia.SUBIENDO.value
    elif reciente < previo:
        tendencia = TendenciaAsistencia.BAJANDO.value
    else:
        tendencia = TendenciaAsistencia.ESTABLE.value
    detalle = texto_asistencia(socio.fecha_alta, ultima, dia)
    return ScoreRiesgo(
        socio_id=socio.id,
        valor=valor,
        categoria=categoria,
        tendencia=tendencia,
        fecha_calculo=momento,
        factores=[
            FactorScore(factor="inasistencia", aporte=aporte_falta, detalle=detalle),
            FactorScore(factor="pago", aporte=aporte_pago, detalle=cuenta),
        ],
    )


def asegurar_scores(db: Session, gimnasio_id: int) -> dict[int, ScoreRiesgo]:
    momento = ahora()
    umbral = _umbral(db, gimnasio_id)
    socios = list(db.scalars(select(Socio).where(Socio.gimnasio_id == gimnasio_id)).all())
    if not socios:
        db.commit()
        return {}
    ids = [socio.id for socio in socios]
    por_socio: dict[int, list[Asistencia]] = defaultdict(list)
    for asistencia in db.scalars(select(Asistencia).where(Asistencia.socio_id.in_(ids))).all():
        por_socio[asistencia.socio_id].append(asistencia)
    vencimientos = _vencimientos(db, ids)
    guardados = _ultimos(db, gimnasio_id)
    limite = momento - timedelta(hours=24)
    for socio in socios:
        actual = guardados.get(socio.id)
        if actual is not None and _local(actual.fecha_calculo) >= limite:
            continue
        db.add(_construir(socio, por_socio[socio.id], vencimientos.get(socio.id), umbral, momento))
    db.commit()
    return _ultimos(db, gimnasio_id)


def recalcular_socio(db: Session, gimnasio_id: int, socio_id: int) -> None:
    momento = ahora()
    umbral = _umbral(db, gimnasio_id)
    socio = db.scalar(select(Socio).where(Socio.id == socio_id, Socio.gimnasio_id == gimnasio_id))
    if socio is None:
        return
    asistencias = list(db.scalars(select(Asistencia).where(Asistencia.socio_id == socio_id)).all())
    vencimiento = db.scalar(select(func.max(Pago.fecha_vencimiento)).where(Pago.socio_id == socio_id))
    db.add(_construir(socio, asistencias, vencimiento, umbral, momento))
    db.commit()
