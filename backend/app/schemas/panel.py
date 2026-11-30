from decimal import Decimal

from pydantic import BaseModel


class PlanIngresoOut(BaseModel):
    nombre: str
    importe: Decimal


class IngresosOut(BaseModel):
    proyectado: Decimal
    cobrado: Decimal
    socios_cobrados: int
    pendiente: Decimal
    socios_pendientes: int
    porcentaje: float
    por_plan: list[PlanIngresoOut]


class AlertaOut(BaseModel):
    socio_id: int
    nombre: str
    detalle: str
    score: int


class DashboardOut(BaseModel):
    periodo: str
    retencion: float | None
    retencion_variacion: float | None
    activos: int
    activos_variacion: float | None
    en_riesgo: int
    inactivos: int
    inactivos_variacion: float | None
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
    checkins: int
    checkins_variacion: float | None
    retencion: float | None
    retencion_variacion: float | None
    ocupacion_pico: float | None
    ocupacion_variacion: float | None
    socios_activos: int
    socios_variacion: float | None
    dias: list[str]
    horas: list[str]
    celdas: list[list[int]]
    retencion_meses: list[PuntoRetencionOut]
    umbral_retencion: float
    meses_bajo_umbral: list[str]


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
