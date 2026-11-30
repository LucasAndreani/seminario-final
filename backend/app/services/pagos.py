from datetime import date

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models import Pago
from app.schemas.pagos import PagoCreate, PagoOut
from app.services.socios import obtener_socio


def _estado_cuenta(db: Session, socio_id: int) -> str:
    vencimiento = db.scalar(select(func.max(Pago.fecha_vencimiento)).where(Pago.socio_id == socio_id))
    if vencimiento is None or vencimiento < date.today():
        return "Vencido"
    return "Al día"


def _pago_out(db: Session, pago: Pago) -> PagoOut:
    return PagoOut(
        id=pago.id,
        socio_id=pago.socio_id,
        importe=pago.importe,
        fecha_pago=pago.fecha_pago,
        periodo_desde=pago.periodo_desde,
        periodo_hasta=pago.periodo_hasta,
        fecha_vencimiento=pago.fecha_vencimiento,
        estado_cuenta=_estado_cuenta(db, pago.socio_id),
    )


def registrar_pago(db: Session, gimnasio_id: int, socio_id: int, usuario_id: int, datos: PagoCreate) -> PagoOut:
    obtener_socio(db, gimnasio_id, socio_id)
    pago = Pago(
        socio_id=socio_id,
        registrado_por=usuario_id,
        importe=datos.importe,
        fecha_pago=datos.fecha_pago,
        periodo_desde=datos.periodo_desde,
        periodo_hasta=datos.periodo_hasta,
        fecha_vencimiento=datos.periodo_hasta,
    )
    db.add(pago)
    db.commit()
    db.refresh(pago)
    from app.services.scores import recalcular_socio

    recalcular_socio(db, gimnasio_id, socio_id)
    return _pago_out(db, pago)


def listar_pagos(db: Session, gimnasio_id: int, socio_id: int) -> list[PagoOut]:
    obtener_socio(db, gimnasio_id, socio_id)
    pagos = db.scalars(
        select(Pago).where(Pago.socio_id == socio_id).order_by(Pago.fecha_pago.desc(), Pago.id.desc())
    ).all()
    return [_pago_out(db, pago) for pago in pagos]
