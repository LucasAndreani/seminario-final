from datetime import date
from decimal import Decimal

from pydantic import BaseModel, Field, model_validator


class PagoCreate(BaseModel):
    tipo_membresia_id: int
    importe: Decimal = Field(gt=0, max_digits=12, decimal_places=2)
    fecha_pago: date
    periodo_desde: date
    periodo_hasta: date

    @model_validator(mode="after")
    def periodo_valido(self) -> "PagoCreate":
        if self.periodo_hasta < self.periodo_desde:
            raise ValueError("El período no es válido")
        return self


class PagoOut(BaseModel):
    id: int
    socio_id: int
    importe: Decimal
    fecha_pago: date
    periodo_desde: date
    periodo_hasta: date
    fecha_vencimiento: date
    estado_cuenta: str
    plan: str | None
