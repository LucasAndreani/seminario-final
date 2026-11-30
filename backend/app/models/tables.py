from __future__ import annotations

from datetime import date, datetime
from decimal import Decimal

from sqlalchemy import (
    CheckConstraint,
    Date,
    DateTime,
    ForeignKey,
    Index,
    Numeric,
    SmallInteger,
    String,
    Text,
    UniqueConstraint,
    func,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import Base
from app.models.enums import CategoriaRiesgo, EstadoSocio, Rol, TendenciaAsistencia

_ROLES = ", ".join(f"'{rol.value}'" for rol in Rol)
_ESTADOS = ", ".join(f"'{estado.value}'" for estado in EstadoSocio)
_CATEGORIAS = ", ".join(f"'{categoria.value}'" for categoria in CategoriaRiesgo)
_TENDENCIAS = ", ".join(f"'{tendencia.value}'" for tendencia in TendenciaAsistencia)


class Gimnasio(Base):
    __tablename__ = "gimnasio"

    id: Mapped[int] = mapped_column(primary_key=True)
    nombre: Mapped[str] = mapped_column(String(120), nullable=False)
    creado_en: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )

    usuarios: Mapped[list[Usuario]] = relationship(back_populates="gimnasio")
    tipos_membresia: Mapped[list[TipoMembresia]] = relationship(back_populates="gimnasio")
    socios: Mapped[list[Socio]] = relationship(back_populates="gimnasio")
    configuraciones: Mapped[list[Configuracion]] = relationship(back_populates="gimnasio")
    metricas: Mapped[list[MetricaMensual]] = relationship(back_populates="gimnasio")


class TipoMembresia(Base):
    __tablename__ = "tipo_membresia"

    id: Mapped[int] = mapped_column(primary_key=True)
    gimnasio_id: Mapped[int] = mapped_column(ForeignKey("gimnasio.id"), nullable=False, index=True)
    nombre: Mapped[str] = mapped_column(String(80), nullable=False)
    importe_mensual: Mapped[Decimal] = mapped_column(Numeric(12, 2), nullable=False)
    por_clase: Mapped[bool] = mapped_column(nullable=False, default=False, server_default="false")
    activa: Mapped[bool] = mapped_column(nullable=False, default=True)

    gimnasio: Mapped[Gimnasio] = relationship(back_populates="tipos_membresia")
    socios: Mapped[list[Socio]] = relationship(back_populates="tipo_membresia")


class Configuracion(Base):
    __tablename__ = "configuracion"
    __table_args__ = (
        UniqueConstraint("gimnasio_id", "clave", name="uq_configuracion_gimnasio_clave"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    gimnasio_id: Mapped[int] = mapped_column(ForeignKey("gimnasio.id"), nullable=False)
    clave: Mapped[str] = mapped_column(String(80), nullable=False)
    valor: Mapped[str] = mapped_column(String(255), nullable=False)

    gimnasio: Mapped[Gimnasio] = relationship(back_populates="configuraciones")


class MetricaMensual(Base):
    __tablename__ = "metrica_mensual"

    id: Mapped[int] = mapped_column(primary_key=True)
    gimnasio_id: Mapped[int] = mapped_column(ForeignKey("gimnasio.id"), nullable=False, index=True)
    mes: Mapped[date] = mapped_column(Date, nullable=False)
    socios_inicio: Mapped[int] = mapped_column(nullable=False)
    socios_retenidos: Mapped[int] = mapped_column(nullable=False)
    tasa_retencion: Mapped[Decimal] = mapped_column(Numeric(8, 4), nullable=False)

    gimnasio: Mapped[Gimnasio] = relationship(back_populates="metricas")


class Socio(Base):
    __tablename__ = "socio"
    __table_args__ = (
        UniqueConstraint("gimnasio_id", "dni", name="uq_socio_gimnasio_dni"),
        CheckConstraint(f"estado IN ({_ESTADOS})", name="ck_socio_estado"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    gimnasio_id: Mapped[int] = mapped_column(ForeignKey("gimnasio.id"), nullable=False, index=True)
    tipo_membresia_id: Mapped[int] = mapped_column(
        ForeignKey("tipo_membresia.id"), nullable=False, index=True
    )
    nombre: Mapped[str] = mapped_column(String(80), nullable=False)
    apellido: Mapped[str] = mapped_column(String(80), nullable=False)
    dni: Mapped[str] = mapped_column(String(20), nullable=False)
    telefono: Mapped[str | None] = mapped_column(String(30))
    email: Mapped[str | None] = mapped_column(String(120))
    fecha_alta: Mapped[date] = mapped_column(Date, nullable=False)
    estado: Mapped[str] = mapped_column(String(20), nullable=False)

    gimnasio: Mapped[Gimnasio] = relationship(back_populates="socios")
    tipo_membresia: Mapped[TipoMembresia] = relationship(back_populates="socios")
    cuenta: Mapped[Usuario | None] = relationship(back_populates="socio")
    asistencias: Mapped[list[Asistencia]] = relationship(back_populates="socio")
    pagos: Mapped[list[Pago]] = relationship(back_populates="socio")
    scores: Mapped[list[ScoreRiesgo]] = relationship(back_populates="socio")
    mensajes: Mapped[list[MensajeReactivacion]] = relationship(back_populates="socio")
    contactos: Mapped[list[ContactoSocio]] = relationship(back_populates="socio")


class Usuario(Base):
    __tablename__ = "usuario"
    __table_args__ = (CheckConstraint(f"rol IN ({_ROLES})", name="ck_usuario_rol"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    gimnasio_id: Mapped[int] = mapped_column(ForeignKey("gimnasio.id"), nullable=False, index=True)
    socio_id: Mapped[int | None] = mapped_column(ForeignKey("socio.id"), unique=True)
    nombre_usuario: Mapped[str] = mapped_column(String(80), unique=True, nullable=False)
    password_hash: Mapped[str] = mapped_column(String(255), nullable=False)
    rol: Mapped[str] = mapped_column(String(30), nullable=False)
    activo: Mapped[bool] = mapped_column(nullable=False, default=True)

    gimnasio: Mapped[Gimnasio] = relationship(back_populates="usuarios")
    socio: Mapped[Socio | None] = relationship(back_populates="cuenta")
    asistencias_registradas: Mapped[list[Asistencia]] = relationship(
        back_populates="registrada_por_usuario"
    )
    pagos_registrados: Mapped[list[Pago]] = relationship(back_populates="registrado_por_usuario")
    contactos_registrados: Mapped[list[ContactoSocio]] = relationship(back_populates="usuario")


class Asistencia(Base):
    __tablename__ = "asistencia"
    __table_args__ = (Index("ix_asistencia_socio_fecha_hora", "socio_id", "fecha_hora"),)

    id: Mapped[int] = mapped_column(primary_key=True)
    socio_id: Mapped[int] = mapped_column(ForeignKey("socio.id"), nullable=False)
    registrada_por: Mapped[int] = mapped_column(ForeignKey("usuario.id"), nullable=False, index=True)
    fecha_hora: Mapped[datetime] = mapped_column(DateTime(timezone=True), nullable=False)

    socio: Mapped[Socio] = relationship(back_populates="asistencias")
    registrada_por_usuario: Mapped[Usuario] = relationship(back_populates="asistencias_registradas")


class Pago(Base):
    __tablename__ = "pago"

    id: Mapped[int] = mapped_column(primary_key=True)
    socio_id: Mapped[int] = mapped_column(ForeignKey("socio.id"), nullable=False, index=True)
    registrado_por: Mapped[int] = mapped_column(ForeignKey("usuario.id"), nullable=False, index=True)
    importe: Mapped[Decimal] = mapped_column(Numeric(12, 2), nullable=False)
    fecha_pago: Mapped[date] = mapped_column(Date, nullable=False)
    periodo_desde: Mapped[date] = mapped_column(Date, nullable=False)
    periodo_hasta: Mapped[date] = mapped_column(Date, nullable=False)
    fecha_vencimiento: Mapped[date] = mapped_column(Date, nullable=False)
    tipo_membresia_id: Mapped[int | None] = mapped_column(ForeignKey("tipo_membresia.id"), index=True)

    socio: Mapped[Socio] = relationship(back_populates="pagos")
    tipo_membresia: Mapped[TipoMembresia | None] = relationship()
    registrado_por_usuario: Mapped[Usuario] = relationship(back_populates="pagos_registrados")


class ScoreRiesgo(Base):
    __tablename__ = "score_riesgo"
    __table_args__ = (
        CheckConstraint("valor BETWEEN 1 AND 10", name="ck_score_riesgo_valor"),
        CheckConstraint(f"categoria IN ({_CATEGORIAS})", name="ck_score_riesgo_categoria"),
        CheckConstraint(f"tendencia IN ({_TENDENCIAS})", name="ck_score_riesgo_tendencia"),
    )

    id: Mapped[int] = mapped_column(primary_key=True)
    socio_id: Mapped[int] = mapped_column(ForeignKey("socio.id"), nullable=False, index=True)
    valor: Mapped[int] = mapped_column(SmallInteger, nullable=False)
    categoria: Mapped[str] = mapped_column(String(20), nullable=False)
    tendencia: Mapped[str] = mapped_column(String(20), nullable=False)
    fecha_calculo: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )

    socio: Mapped[Socio] = relationship(back_populates="scores")
    factores: Mapped[list[FactorScore]] = relationship(back_populates="score")
    mensajes: Mapped[list[MensajeReactivacion]] = relationship(back_populates="score")


class FactorScore(Base):
    __tablename__ = "factor_score"

    id: Mapped[int] = mapped_column(primary_key=True)
    score_id: Mapped[int] = mapped_column(ForeignKey("score_riesgo.id"), nullable=False, index=True)
    factor: Mapped[str] = mapped_column(String(80), nullable=False)
    aporte: Mapped[Decimal] = mapped_column(Numeric(8, 2), nullable=False)
    detalle: Mapped[str | None] = mapped_column(String(255))

    score: Mapped[ScoreRiesgo] = relationship(back_populates="factores")


class MensajeReactivacion(Base):
    __tablename__ = "mensaje_reactivacion"

    id: Mapped[int] = mapped_column(primary_key=True)
    socio_id: Mapped[int] = mapped_column(ForeignKey("socio.id"), nullable=False, index=True)
    score_id: Mapped[int] = mapped_column(ForeignKey("score_riesgo.id"), nullable=False, index=True)
    texto: Mapped[str] = mapped_column(Text, nullable=False)
    fecha_generacion: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )

    socio: Mapped[Socio] = relationship(back_populates="mensajes")
    score: Mapped[ScoreRiesgo] = relationship(back_populates="mensajes")
    contactos: Mapped[list[ContactoSocio]] = relationship(back_populates="mensaje")


class ContactoSocio(Base):
    __tablename__ = "contacto_socio"

    id: Mapped[int] = mapped_column(primary_key=True)
    socio_id: Mapped[int] = mapped_column(ForeignKey("socio.id"), nullable=False, index=True)
    mensaje_id: Mapped[int | None] = mapped_column(ForeignKey("mensaje_reactivacion.id"))
    usuario_id: Mapped[int] = mapped_column(ForeignKey("usuario.id"), nullable=False, index=True)
    fecha: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), nullable=False, server_default=func.now()
    )
    canal: Mapped[str] = mapped_column(String(40), nullable=False)
    respondio: Mapped[bool] = mapped_column(nullable=False, default=False)
    observacion: Mapped[str | None] = mapped_column(Text)

    socio: Mapped[Socio] = relationship(back_populates="contactos")
    mensaje: Mapped[MensajeReactivacion | None] = relationship(back_populates="contactos")
    usuario: Mapped[Usuario] = relationship(back_populates="contactos_registrados")
