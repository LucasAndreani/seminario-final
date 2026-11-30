from datetime import date
from decimal import Decimal

from pydantic import BaseModel


class PlanIngresoOut(BaseModel):
    nombre: str
    importe: Decimal


class IngresosOut(BaseModel):
    proyectado: Decimal | None
    cobrado: Decimal
    socios_cobrados: int
    pendiente: Decimal
    socios_pendientes: int
    porcentaje: float
    ajustada: bool
    aviso: str | None
    por_plan: list[PlanIngresoOut]


class AlertaOut(BaseModel):
    socio_id: int
    nombre: str
    detalle: str
    score: int


class ComparacionRetencionOut(BaseModel):
    clave: str
    etiqueta: str
    referencia: str
    base: float | None
    variacion: float | None
    socios: int | None
    total: int | None


class DashboardOut(BaseModel):
    periodo: str
    retencion: float | None
    retencion_socios: int | None
    retencion_total: int | None
    retencion_variacion: float | None
    retencion_comparaciones: list[ComparacionRetencionOut]
    activos: int
    activos_variacion: float | None
    en_riesgo: int
    inactivos: int
    vencidos: int
    monto_vencido: Decimal
    ingresos: IngresosOut
    alertas: list[AlertaOut]


class PuntoRetencionOut(BaseModel):
    mes: str
    corto: str
    tasa: float | None


class MetricasOut(BaseModel):
    periodo: str
    rango_desde: str
    rango_hasta: str
    checkins: int
    checkins_variacion: float | None
    retencion: float | None
    retencion_socios: int | None
    retencion_total: int | None
    retencion_variacion: float | None
    retencion_comparaciones: list[ComparacionRetencionOut]
    ocupacion_pico: float | None
    ocupacion_cantidad: int | None
    ocupacion_capacidad: int
    ocupacion_cuando: str | None
    ocupacion_variacion: float | None
    socios_activos: int
    socios_variacion: float | None
    dias: list[str]
    horas: list[str]
    celdas: list[list[int]]
    retencion_meses: list[PuntoRetencionOut]


class VencimientoOut(BaseModel):
    socio_id: int
    nombre: str
    apellido: str
    dni: str
    fecha_vencimiento: date
    monto: Decimal
    estado_cuenta: str


class AsistenciaOut(BaseModel):
    id: int
    socio_id: int
    nombre: str
    apellido: str
    dni: str
    fecha: str
    hora: str
    area: str
    estado: str
    score: int


class DiarioOut(BaseModel):
    fecha: str
    total: int
    ingresos: list[AsistenciaOut]


class AsistenciaCreate(BaseModel):
    socio_id: int
