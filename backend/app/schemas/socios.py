from datetime import date
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator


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
    activa: bool


class SocioCreate(BaseModel):
    nombre: str = Field(min_length=1, max_length=80)
    apellido: str = Field(min_length=1, max_length=80)
    dni: str = Field(min_length=1, max_length=20)
    telefono: str | None = Field(default=None, max_length=30)
    email: str | None = Field(default=None, max_length=120)
    tipo_membresia_id: int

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
    def requiere_contacto(self) -> "SocioCreate":
        if not self.telefono and not self.email:
            raise ValueError("Indicá un teléfono o un email")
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
