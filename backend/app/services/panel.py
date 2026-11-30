from collections import defaultdict
from datetime import date, datetime, time
from decimal import Decimal

from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload

from app.models import Asistencia, MetricaMensual, Pago, Socio
from app.models.enums import CategoriaRiesgo, EstadoSocio
from app.schemas.panel import (
    AlertaOut,
    DashboardOut,
    IngresosOut,
    MetricasOut,
    PlanIngresoOut,
    PuntoRetencionOut,
)
from app.services.scores import (
    ZONA,
    asegurar_scores,
    dias_sin_asistir,
    estado_cuenta,
    hoy,
    mapa_ultimas,
    texto_asistencia,
)
from app.services.socios import listar_socios

MESES = (
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
)
CORTOS = ("Ene", "Feb", "Mar", "Abr", "May", "Jun", "Jul", "Ago", "Sep", "Oct", "Nov", "Dic")
DIAS = ["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"]
HORAS = ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"]
UMBRAL_RETENCION = 85.0


def _inicio_mes(ancla: date, delta: int = 0) -> date:
    mes = ancla.month + delta
    anio = ancla.year
    while mes < 1:
        mes += 12
        anio -= 1
    while mes > 12:
        mes -= 12
        anio += 1
    return date(anio, mes, 1)


def _periodo(dia: date) -> str:
    return f"{MESES[dia.month - 1].capitalize()} {dia.year}"


def _variacion(actual: float, base: float) -> float | None:
    if base == 0:
        return None
    return round((actual - base) / base * 100, 1)


def _puntos(actual: float | None, base: float | None) -> float | None:
    if actual is None or base is None:
        return None
    return round(actual - base, 1)


def _rango(inicio: date, fin: date) -> tuple[datetime, datetime]:
    return (
        datetime.combine(inicio, time.min, tzinfo=ZONA),
        datetime.combine(fin, time.min, tzinfo=ZONA),
    )


def _contar_checkins(db: Session, gimnasio_id: int, inicio: date, fin: date) -> int:
    desde, hasta = _rango(inicio, fin)
    return (
        db.scalar(
            select(func.count())
            .select_from(Asistencia)
            .join(Socio, Socio.id == Asistencia.socio_id)
            .where(
                Socio.gimnasio_id == gimnasio_id,
                Asistencia.fecha_hora >= desde,
                Asistencia.fecha_hora < hasta,
            )
        )
        or 0
    )


def _grilla(db: Session, gimnasio_id: int, inicio: date, fin: date) -> list[list[int]]:
    desde, hasta = _rango(inicio, fin)
    filas = db.scalars(
        select(Asistencia)
        .join(Socio, Socio.id == Asistencia.socio_id)
        .where(
            Socio.gimnasio_id == gimnasio_id,
            Asistencia.fecha_hora >= desde,
            Asistencia.fecha_hora < hasta,
        )
    ).all()
    celdas = [[0 for _ in DIAS] for _ in HORAS]
    for fila in filas:
        local = fila.fecha_hora.astimezone(ZONA)
        hora = local.hour
        if hora < 8:
            indice = 0
        elif hora >= 22:
            indice = len(HORAS) - 1
        else:
            indice = (hora - 8) // 2
        celdas[indice][local.weekday()] += 1
    return celdas


def _pico(celdas: list[list[int]]) -> float | None:
    total = sum(sum(fila) for fila in celdas)
    if total == 0:
        return None
    pico = max(valor for fila in celdas for valor in fila)
    return round(pico / total * 100, 1)


def _retencion(socios: list[Socio], inicio: date) -> tuple[int, int, float | None]:
    cohorte = [socio for socio in socios if socio.fecha_alta < inicio]
    if not cohorte:
        return 0, 0, None
    retenidos = sum(1 for socio in cohorte if socio.estado == EstadoSocio.ACTIVO.value)
    return len(cohorte), retenidos, round(retenidos / len(cohorte) * 100, 1)


def _guardar_metrica(db: Session, gimnasio_id: int, mes: date, inicio: int, retenidos: int) -> None:
    if inicio == 0:
        return
    tasa = (Decimal(retenidos) / Decimal(inicio)).quantize(Decimal("0.0001"))
    fila = db.scalar(
        select(MetricaMensual)
        .where(MetricaMensual.gimnasio_id == gimnasio_id, MetricaMensual.mes == mes)
        .order_by(MetricaMensual.id.desc())
    )
    if fila is None:
        db.add(
            MetricaMensual(
                gimnasio_id=gimnasio_id,
                mes=mes,
                socios_inicio=inicio,
                socios_retenidos=retenidos,
                tasa_retencion=tasa,
            )
        )
    else:
        fila.socios_inicio = inicio
        fila.socios_retenidos = retenidos
        fila.tasa_retencion = tasa
    db.commit()


def _tasa_guardada(db: Session, gimnasio_id: int, mes: date) -> float | None:
    fila = db.scalar(
        select(MetricaMensual)
        .where(MetricaMensual.gimnasio_id == gimnasio_id, MetricaMensual.mes == mes)
        .order_by(MetricaMensual.id.desc())
    )
    if fila is None:
        return None
    return round(float(fila.tasa_retencion) * 100, 1)


def resumen(db: Session, gimnasio_id: int) -> DashboardOut:
    dia = hoy()
    inicio = _inicio_mes(dia)
    fin = _inicio_mes(dia, 1)
    inicio_anterior = _inicio_mes(dia, -1)
    scores = asegurar_scores(db, gimnasio_id)
    socios = listar_socios(db, gimnasio_id)
    ultimas = mapa_ultimas(db, gimnasio_id)
    vencimientos = {
        socio_id: vencimiento
        for socio_id, vencimiento in db.execute(
            select(Pago.socio_id, func.max(Pago.fecha_vencimiento))
            .join(Socio, Socio.id == Pago.socio_id)
            .where(Socio.gimnasio_id == gimnasio_id)
            .group_by(Pago.socio_id)
        ).all()
    }
    activos = [socio for socio in socios if socio.estado == EstadoSocio.ACTIVO.value]
    inactivos = [socio for socio in socios if socio.estado == EstadoSocio.INACTIVO.value]
    vencidos = [
        socio
        for socio in socios
        if estado_cuenta(vencimientos.get(socio.id), dia) == "Vencido"
    ]
    activos_base = sum(1 for socio in activos if socio.fecha_alta < inicio)
    inactivos_base = sum(1 for socio in inactivos if socio.fecha_alta < inicio)
    cohorte, retenidos, tasa = _retencion(socios, inicio)
    _guardar_metrica(db, gimnasio_id, inicio, cohorte, retenidos)
    tasa_anterior = _tasa_guardada(db, gimnasio_id, inicio_anterior)
    desde_3 = _inicio_mes(dia, -2)
    pagos = list(
        db.scalars(
            select(Pago)
            .join(Socio, Socio.id == Pago.socio_id)
            .options(joinedload(Pago.socio).joinedload(Socio.tipo_membresia))
            .where(
                Socio.gimnasio_id == gimnasio_id,
                Pago.fecha_pago >= desde_3,
                Pago.fecha_pago < fin,
            )
        )
        .unique()
        .all()
    )
    pagos_mes = [pago for pago in pagos if inicio <= pago.fecha_pago < fin]
    cobrado = sum((pago.importe for pago in pagos_mes), Decimal("0"))
    socios_cobrados = len({pago.socio_id for pago in pagos_mes})
    esperado = sum((socio.tipo_membresia.importe_mensual for socio in activos), Decimal("0"))
    esperado_3 = Decimal("0")
    cobrado_3 = sum((pago.importe for pago in pagos), Decimal("0"))
    for delta in (-2, -1, 0):
        corte = _inicio_mes(dia, delta + 1)
        for socio in activos:
            if socio.fecha_alta < corte:
                esperado_3 += socio.tipo_membresia.importe_mensual
    proyectado = (esperado * (cobrado_3 / esperado_3)).quantize(Decimal("0.01")) if esperado_3 else Decimal("0")
    pendientes = [
        socio
        for socio in activos
        if estado_cuenta(vencimientos.get(socio.id), dia) != "Al día"
    ]
    pendiente = sum((socio.tipo_membresia.importe_mensual for socio in pendientes), Decimal("0"))
    if proyectado > 0:
        porcentaje = float(min(Decimal(100), (cobrado / proyectado * 100).quantize(Decimal("0.1"))))
    elif cobrado > 0:
        porcentaje = 100.0
    else:
        porcentaje = 0.0
    por_plan: dict[str, Decimal] = defaultdict(lambda: Decimal("0"))
    for socio in activos:
        por_plan[socio.tipo_membresia.nombre] += Decimal("0")
    for pago in pagos_mes:
        por_plan[pago.socio.tipo_membresia.nombre] += pago.importe
    alertas_orden: list[tuple[int, int, str, str, int]] = []
    for socio in socios:
        score = scores.get(socio.id)
        if score is None or score.categoria != CategoriaRiesgo.EN_RIESGO.value:
            continue
        dias = dias_sin_asistir(socio.fecha_alta, ultimas.get(socio.id), dia)
        detalle = texto_asistencia(socio.fecha_alta, ultimas.get(socio.id), dia)
        if estado_cuenta(vencimientos.get(socio.id), dia) == "Vencido":
            detalle = f"{detalle} · pago vencido"
        alertas_orden.append((score.valor, dias, f"{socio.nombre} {socio.apellido}", detalle, socio.id))
    alertas_orden.sort(key=lambda item: (-item[0], -item[1], item[2]))
    return DashboardOut(
        periodo=_periodo(dia),
        retencion=tasa,
        retencion_variacion=_puntos(tasa, tasa_anterior),
        activos=len(activos),
        activos_variacion=_variacion(len(activos), activos_base),
        en_riesgo=len(alertas_orden),
        inactivos=len(inactivos),
        inactivos_variacion=_variacion(len(inactivos), inactivos_base),
        vencidos=len(vencidos),
        monto_vencido=sum((socio.tipo_membresia.importe_mensual for socio in vencidos), Decimal("0")),
        ingresos=IngresosOut(
            proyectado=proyectado,
            cobrado=cobrado,
            socios_cobrados=socios_cobrados,
            pendiente=pendiente,
            socios_pendientes=len(pendientes),
            porcentaje=porcentaje,
            por_plan=[
                PlanIngresoOut(nombre=nombre, importe=importe)
                for nombre, importe in sorted(por_plan.items())
            ],
        ),
        alertas=[
            AlertaOut(socio_id=socio_id, nombre=nombre, detalle=detalle, score=score)
            for score, _, nombre, detalle, socio_id in alertas_orden
        ],
    )


def metricas(db: Session, gimnasio_id: int) -> MetricasOut:
    dia = hoy()
    inicio = _inicio_mes(dia)
    fin = _inicio_mes(dia, 1)
    anterior = _inicio_mes(dia, -1)
    asegurar_scores(db, gimnasio_id)
    socios = listar_socios(db, gimnasio_id)
    cohorte, retenidos, tasa = _retencion(socios, inicio)
    _guardar_metrica(db, gimnasio_id, inicio, cohorte, retenidos)
    tasa_anterior = _tasa_guardada(db, gimnasio_id, anterior)
    checkins = _contar_checkins(db, gimnasio_id, inicio, fin)
    checkins_anterior = _contar_checkins(db, gimnasio_id, anterior, inicio)
    celdas = _grilla(db, gimnasio_id, inicio, fin)
    celdas_anterior = _grilla(db, gimnasio_id, anterior, inicio)
    pico = _pico(celdas)
    pico_anterior = _pico(celdas_anterior)
    activos = sum(1 for socio in socios if socio.estado == EstadoSocio.ACTIVO.value)
    activos_base = sum(
        1
        for socio in socios
        if socio.estado == EstadoSocio.ACTIVO.value and socio.fecha_alta < inicio
    )
    puntos: list[PuntoRetencionOut] = []
    for delta in range(-5, 1):
        mes = _inicio_mes(dia, delta)
        if delta == 0:
            valor = tasa
        else:
            valor = _tasa_guardada(db, gimnasio_id, mes)
        puntos.append(
            PuntoRetencionOut(
                mes=MESES[mes.month - 1].capitalize(),
                corto=CORTOS[mes.month - 1],
                tasa=valor,
            )
        )
    return MetricasOut(
        periodo=_periodo(dia),
        checkins=checkins,
        checkins_variacion=_variacion(checkins, checkins_anterior),
        retencion=tasa,
        retencion_variacion=_puntos(tasa, tasa_anterior),
        ocupacion_pico=pico,
        ocupacion_variacion=_puntos(pico, pico_anterior),
        socios_activos=activos,
        socios_variacion=_variacion(activos, activos_base),
        dias=DIAS,
        horas=HORAS,
        celdas=celdas,
        retencion_meses=puntos,
        umbral_retencion=UMBRAL_RETENCION,
        meses_bajo_umbral=[
            punto.mes for punto in puntos if punto.tasa is not None and punto.tasa < UMBRAL_RETENCION
        ],
    )
