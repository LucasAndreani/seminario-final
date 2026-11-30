from collections import defaultdict
from datetime import date, datetime, time, timedelta
from decimal import Decimal
from typing import NamedTuple

from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload

from app.models import Asistencia, MetricaMensual, Pago, Socio
from app.models.enums import CategoriaRiesgo, EstadoSocio
from app.schemas.panel import (
    AlertaOut,
    ComparacionRetencionOut,
    DashboardOut,
    IngresosOut,
    MetricasOut,
    PlanIngresoOut,
    PuntoRetencionOut,
    VencimientoOut,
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
AVISO_SIN_HISTORIAL = "No hay historial de cobro suficiente para ajustar la proyección."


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


def _porcentaje(valor: float) -> str:
    texto = f"{valor:.1f}"
    if texto.endswith(".0"):
        texto = texto[:-2]
    return texto.replace(".", ",")


COMPARACIONES = (
    ("mes", "Mes anterior", "el mes anterior", 1),
    ("tres", "3 meses anteriores", "el promedio de los 3 meses anteriores", 3),
    ("seis", "6 meses anteriores", "el promedio de los 6 meses anteriores", 6),
    ("anio", "Mismo mes del año pasado", "el mismo mes del año pasado", 12),
)


def _pagos_por_socio(db: Session, gimnasio_id: int) -> dict[int, list[Pago]]:
    filas = db.scalars(
        select(Pago).join(Socio, Socio.id == Pago.socio_id).where(Socio.gimnasio_id == gimnasio_id)
    ).all()
    mapa: dict[int, list[Pago]] = defaultdict(list)
    for pago in filas:
        mapa[pago.socio_id].append(pago)
    return mapa


class _Corte(NamedTuple):
    mes: date
    retenidos: int | None
    total: int | None
    tasa: float | None


def _conteo_cobertura(socios: list[Socio], pagos: dict[int, list[Pago]], mes: date) -> _Corte:
    fin = _inicio_mes(mes, 1) - timedelta(days=1)
    cohorte = [socio for socio in socios if socio.fecha_alta < mes]
    if not cohorte:
        return _Corte(mes, None, None, None)
    retenidos = sum(
        1
        for socio in cohorte
        if any(pago.periodo_desde <= fin and pago.periodo_hasta >= fin for pago in pagos.get(socio.id, []))
    )
    return _Corte(mes, retenidos, len(cohorte), round(retenidos / len(cohorte) * 100, 1))


def _serie_retencion(
    socios: list[Socio],
    pagos: dict[int, list[Pago]],
    dia: date,
    retenidos_actual: int,
    total_actual: int,
    tasa_actual: float | None,
) -> list[_Corte]:
    serie: list[_Corte] = []
    for delta in range(-12, 1):
        mes = _inicio_mes(dia, delta)
        if delta == 0:
            if tasa_actual is None:
                serie.append(_Corte(mes, None, None, None))
            else:
                serie.append(_Corte(mes, retenidos_actual, total_actual, tasa_actual))
        else:
            serie.append(_conteo_cobertura(socios, pagos, mes))
    return serie


def _promedio(valores: list[int | float]) -> float:
    return round(sum(valores) / len(valores), 1)


def _comparaciones(serie: list[_Corte], dia: date, tasa: float | None) -> list[ComparacionRetencionOut]:
    por_mes = {corte.mes: corte for corte in serie}
    salida: list[ComparacionRetencionOut] = []
    for clave, etiqueta, referencia, cantidad in COMPARACIONES:
        if cantidad == 12:
            meses = [_inicio_mes(dia, -12)]
        else:
            meses = [_inicio_mes(dia, -indice) for indice in range(cantidad, 0, -1)]
        cortes = [por_mes.get(mes) for mes in meses]
        if any(corte is None or corte.tasa is None or corte.retenidos is None or corte.total is None for corte in cortes):
            base = None
            socios_base = None
            total_base = None
        else:
            base = _promedio([corte.tasa for corte in cortes if corte is not None and corte.tasa is not None])
            socios_base = _promedio([corte.retenidos for corte in cortes if corte is not None and corte.retenidos is not None])
            total_base = _promedio([corte.total for corte in cortes if corte is not None and corte.total is not None])
        salida.append(
            ComparacionRetencionOut(
                clave=clave,
                etiqueta=etiqueta,
                referencia=referencia,
                base=base,
                variacion=_puntos(tasa, base),
                socios=socios_base,
                total=total_base,
            )
        )
    return salida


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


def resumen(db: Session, gimnasio_id: int) -> DashboardOut:
    dia = hoy()
    inicio = _inicio_mes(dia)
    fin = _inicio_mes(dia, 1)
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
    vencidos = [socio for socio in socios if socio.estado == EstadoSocio.VENCIDO.value]
    activos_base = sum(1 for socio in activos if socio.fecha_alta < inicio)
    inactivos_base = sum(1 for socio in inactivos if socio.fecha_alta < inicio)
    cohorte, retenidos, tasa = _retencion(socios, inicio)
    _guardar_metrica(db, gimnasio_id, inicio, cohorte, retenidos)
    comparaciones = _comparaciones(
        _serie_retencion(socios, _pagos_por_socio(db, gimnasio_id), dia, retenidos, cohorte, tasa),
        dia,
        tasa,
    )
    tasa_anterior = next(item.base for item in comparaciones if item.clave == "mes")
    desde_hist = _inicio_mes(dia, -3)
    pagos = list(
        db.scalars(
            select(Pago)
            .join(Socio, Socio.id == Pago.socio_id)
            .options(joinedload(Pago.socio).joinedload(Socio.tipo_membresia))
            .where(
                Socio.gimnasio_id == gimnasio_id,
                (Pago.fecha_pago >= desde_hist) | (Pago.fecha_vencimiento >= desde_hist),
            )
        )
        .unique()
        .all()
    )
    pagos_mes = [pago for pago in pagos if inicio <= pago.fecha_pago < fin]
    cobrado = sum((pago.importe for pago in pagos_mes), Decimal("0"))
    socios_cobrados = len({pago.socio_id for pago in pagos_mes})
    vencimientos_hist = [
        pago for pago in pagos if desde_hist <= pago.fecha_vencimiento < inicio
    ]
    renovados = 0
    for pago in vencimientos_hist:
        if any(
            otro.socio_id == pago.socio_id
            and otro.id != pago.id
            and otro.fecha_pago > pago.fecha_pago
            and otro.periodo_hasta > pago.fecha_vencimiento
            for otro in pagos
        ):
            renovados += 1
    tasa_cobro = (Decimal(renovados) / Decimal(len(vencimientos_hist))) if vencimientos_hist else None
    por_vencer = [
        socio
        for socio in activos
        if not socio.tipo_membresia.por_clase
        and (vence := vencimientos.get(socio.id)) is not None
        and vence < fin
    ]
    pendiente = sum((socio.tipo_membresia.importe_mensual for socio in por_vencer), Decimal("0"))
    ajustada = tasa_cobro is not None
    if ajustada and tasa_cobro is not None:
        proyectado = (cobrado + pendiente * tasa_cobro).quantize(Decimal("0.01"))
        aviso = None
    else:
        proyectado = None
        aviso = AVISO_SIN_HISTORIAL
    if proyectado and proyectado > 0:
        porcentaje = float(min(Decimal(100), (cobrado / proyectado * 100).quantize(Decimal("0.1"))))
    elif cobrado > 0 and proyectado is None:
        porcentaje = 0.0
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
        retencion_socios=retenidos if tasa is not None else None,
        retencion_total=cohorte if tasa is not None else None,
        retencion_variacion=_puntos(tasa, tasa_anterior),
        retencion_comparaciones=comparaciones,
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
            socios_pendientes=len(por_vencer),
            porcentaje=porcentaje,
            ajustada=ajustada,
            aviso=aviso,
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


def metricas(
    db: Session,
    gimnasio_id: int,
    desde: date | None = None,
    hasta: date | None = None,
) -> MetricasOut:
    dia = hoy()
    inicio = _inicio_mes(dia)
    fin = _inicio_mes(dia, 1)
    if desde is None or hasta is None:
        desde = inicio
        hasta = fin - timedelta(days=1)
    largo = (hasta - desde).days + 1
    previo_hasta = desde - timedelta(days=1)
    previo_desde = previo_hasta - timedelta(days=largo - 1)
    asegurar_scores(db, gimnasio_id)
    socios = listar_socios(db, gimnasio_id)
    cohorte, retenidos, tasa = _retencion(socios, inicio)
    _guardar_metrica(db, gimnasio_id, inicio, cohorte, retenidos)
    serie = _serie_retencion(socios, _pagos_por_socio(db, gimnasio_id), dia, retenidos, cohorte, tasa)
    comparaciones = _comparaciones(serie, dia, tasa)
    tasa_anterior = next(item.base for item in comparaciones if item.clave == "mes")
    checkins = _contar_checkins(db, gimnasio_id, desde, hasta + timedelta(days=1))
    checkins_anterior = _contar_checkins(db, gimnasio_id, previo_desde, previo_hasta + timedelta(days=1))
    celdas = _grilla(db, gimnasio_id, desde, hasta + timedelta(days=1))
    celdas_anterior = _grilla(db, gimnasio_id, previo_desde, previo_hasta + timedelta(days=1))
    pico = _pico(celdas)
    pico_anterior = _pico(celdas_anterior)
    activos = sum(1 for socio in socios if socio.estado == EstadoSocio.ACTIVO.value)
    activos_base = sum(
        1
        for socio in socios
        if socio.estado == EstadoSocio.ACTIVO.value and socio.fecha_alta < inicio
    )
    puntos = [
        PuntoRetencionOut(
            mes=f"{MESES[corte.mes.month - 1].capitalize()} {corte.mes.year}",
            corto=CORTOS[corte.mes.month - 1] if corte.mes.year == dia.year else f"{CORTOS[corte.mes.month - 1]} {str(corte.mes.year)[2:]}",
            tasa=corte.tasa,
        )
        for corte in serie
    ]
    alerta = None
    if tasa is not None and tasa_anterior is not None and tasa_anterior - tasa > 5:
        alerta = (
            f"Siguen al día el {_porcentaje(tasa)}% de los socios que ya estaban. "
            f"El mes anterior era el {_porcentaje(tasa_anterior)}%."
        )
    return MetricasOut(
        periodo=_periodo(dia),
        rango_desde=desde.isoformat(),
        rango_hasta=hasta.isoformat(),
        checkins=checkins,
        checkins_variacion=_variacion(checkins, checkins_anterior),
        retencion=tasa,
        retencion_socios=retenidos if tasa is not None else None,
        retencion_total=cohorte if tasa is not None else None,
        retencion_variacion=_puntos(tasa, tasa_anterior),
        retencion_comparaciones=comparaciones,
        alerta_retencion=alerta,
        ocupacion_pico=pico,
        ocupacion_variacion=_puntos(pico, pico_anterior),
        socios_activos=activos,
        socios_variacion=_variacion(activos, activos_base),
        dias=DIAS,
        horas=HORAS,
        celdas=celdas,
        retencion_meses=puntos,
    )


def listar_vencimientos(db: Session, gimnasio_id: int) -> list[VencimientoOut]:
    dia = hoy()
    limite = dia + timedelta(days=7)
    socios = listar_socios(db, gimnasio_id)
    fechas = {
        socio_id: vencimiento
        for socio_id, vencimiento in db.execute(
            select(Pago.socio_id, func.max(Pago.fecha_vencimiento))
            .join(Socio, Socio.id == Pago.socio_id)
            .where(Socio.gimnasio_id == gimnasio_id)
            .group_by(Pago.socio_id)
        ).all()
    }
    salida = []
    for socio in socios:
        vencimiento = fechas.get(socio.id)
        if vencimiento is None or vencimiento > limite:
            continue
        if socio.estado == EstadoSocio.INACTIVO.value:
            continue
        salida.append(
            VencimientoOut(
                socio_id=socio.id,
                nombre=socio.nombre,
                apellido=socio.apellido,
                dni=socio.dni,
                fecha_vencimiento=vencimiento,
                monto=socio.tipo_membresia.importe_mensual,
                estado_cuenta=estado_cuenta(vencimiento, dia),
            )
        )
    salida.sort(key=lambda item: (item.fecha_vencimiento, item.apellido))
    return salida


def filas_en_riesgo(db: Session, gimnasio_id: int) -> list[dict[str, str]]:
    scores = asegurar_scores(db, gimnasio_id)
    ultimas = mapa_ultimas(db, gimnasio_id)
    filas = []
    for socio in listar_socios(db, gimnasio_id):
        score = scores.get(socio.id)
        if score is None or score.categoria != CategoriaRiesgo.EN_RIESGO.value:
            continue
        ultima = ultimas.get(socio.id)
        filas.append(
            {
                "nombre": socio.nombre,
                "apellido": socio.apellido,
                "telefono": socio.telefono or "",
                "email": socio.email or "",
                "ultima_asistencia": "" if ultima is None else ultima.astimezone(ZONA).strftime("%d/%m/%Y %H:%M"),
                "score": str(score.valor),
                "_orden": score.valor,
            }
        )
    filas.sort(key=lambda fila: (-int(fila["_orden"]), fila["apellido"], fila["nombre"]))
    for fila in filas:
        fila.pop("_orden")
    return filas
