from datetime import date, datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator

from app.models.enums import EstadoSocio


class TipoMembresiaCreate(BaseModel):
    nombre: str = Field(min_length=1, max_length=80)
    importe_mensual: Decimal = Field(gt=0, max_digits=12, decimal_places=2)

    @field_validator("nombre")
    @classmethod
    def nombre_limpio(cls, value: str) -> str:
        limpio = value.strip()
        if not limpio:
            raise ValueError("El nombre es obligatorio")
        return limpio


class TipoMembresiaOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre: str
    importe_mensual: Decimal
    por_clase: bool
    activa: bool


class SocioCreate(BaseModel):
    nombre: str = Field(min_length=1, max_length=80)
    apellido: str = Field(min_length=1, max_length=80)
    dni: str = Field(min_length=1, max_length=20)
    telefono: str | None = Field(default=None, max_length=30)
    email: str | None = Field(default=None, max_length=120)
    tipo_membresia_id: int
    importe: Decimal = Field(gt=0, max_digits=12, decimal_places=2)
    fecha_pago: date
    periodo_desde: date
    periodo_hasta: date

    @field_validator("nombre", "apellido", "dni")
    @classmethod
    def texto_obligatorio(cls, value: str) -> str:
        limpio = value.strip()
        if not limpio:
            raise ValueError("Campo obligatorio")
        return limpio

    @field_validator("telefono", "email")
    @classmethod
    def contacto_limpio(cls, value: str | None) -> str | None:
        if value is None:
            return None
        limpio = value.strip()
        return limpio or None

    @field_validator("email")
    @classmethod
    def email_valido(cls, value: str | None) -> str | None:
        if value is None:
            return None
        if "@" not in value or "." not in value.split("@")[-1]:
            raise ValueError("El email no es válido")
        return value

    @model_validator(mode="after")
    def requiere_contacto_y_periodo(self) -> "SocioCreate":
        if not self.telefono and not self.email:
            raise ValueError("Indicá un teléfono o un email")
        if self.periodo_hasta < self.periodo_desde:
            raise ValueError("El período no es válido")
        return self


class SocioUpdate(BaseModel):
    nombre: str | None = Field(default=None, max_length=80)
    apellido: str | None = Field(default=None, max_length=80)
    dni: str | None = Field(default=None, max_length=20)
    telefono: str | None = Field(default=None, max_length=30)
    email: str | None = Field(default=None, max_length=120)
    tipo_membresia_id: int | None = None
    estado: str | None = None

    @field_validator("nombre", "apellido", "dni")
    @classmethod
    def texto_opcional(cls, value: str | None) -> str | None:
        if value is None:
            return None
        limpio = value.strip()
        if not limpio:
            raise ValueError("Campo obligatorio")
        return limpio

    @field_validator("telefono", "email")
    @classmethod
    def contacto_limpio(cls, value: str | None) -> str | None:
        if value is None:
            return None
        limpio = value.strip()
        return limpio or None

    @field_validator("email")
    @classmethod
    def email_valido(cls, value: str | None) -> str | None:
        if value is None:
            return None
        if "@" not in value or "." not in value.split("@")[-1]:
            raise ValueError("El email no es válido")
        return value

    @field_validator("estado")
    @classmethod
    def estado_valido(cls, value: str | None) -> str | None:
        if value is None:
            return None
        permitidos = {estado.value for estado in EstadoSocio}
        if value not in permitidos:
            raise ValueError("El estado debe ser Activo, Vencido o Inactivo")
        return value

    @model_validator(mode="after")
    def sin_campos_vacios(self) -> "SocioUpdate":
        obligatorios = {"nombre", "apellido", "dni", "estado", "tipo_membresia_id"}
        for campo in obligatorios & self.model_fields_set:
            if getattr(self, campo) is None:
                raise ValueError("Campo obligatorio")
        return self


class SocioOut(BaseModel):
    id: int
    nombre: str
    apellido: str
    dni: str
    telefono: str | None
    email: str | None
    fecha_alta: date
    estado: str
    tipo_membresia_id: int
    tipo_membresia_nombre: str
    importe_mensual: Decimal
    fecha_vencimiento: date | None
    estado_cuenta: str
    score: int | None
    categoria_riesgo: str | None
    tendencia: str | None
    dias_sin_asistir: int
    ultima_asistencia: datetime | None
