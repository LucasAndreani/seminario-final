from datetime import datetime
from decimal import Decimal

from pydantic import BaseModel, Field


class UmbralIn(BaseModel):
    dias: int = Field(ge=1, le=365)


class UmbralOut(BaseModel):
    dias: int


class CapacidadIn(BaseModel):
    personas: int = Field(ge=1, le=5000)


class CapacidadOut(BaseModel):
    personas: int


class FactorOut(BaseModel):
    factor: str
    aporte: Decimal
    detalle: str | None


class MensajeOut(BaseModel):
    id: int
    texto: str
    fecha_generacion: datetime


class ScoreDetalleOut(BaseModel):
    valor: int | None
    categoria: str | None
    tendencia: str | None
    factores: list[FactorOut]
    mensaje: MensajeOut | None


class MensajeEdit(BaseModel):
    texto: str = Field(min_length=1)


class ContactoIn(BaseModel):
    canal: str = Field(min_length=1, max_length=40)
    respondio: bool = False
    observacion: str | None = None


class ContactoOut(BaseModel):
    id: int
    fecha: datetime
    canal: str
    respondio: bool
    observacion: str | None
    usuario: str
