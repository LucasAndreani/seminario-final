from datetime import date, datetime, time, timedelta

from sqlalchemy import func, select
from sqlalchemy.orm import Session, joinedload

from app.models import Asistencia, Socio
from app.services.scores import ZONA, hoy, recalcular_socio
from app.services.socios import obtener_socio


class IngresoReciente(Exception):
    pass


def _rango(dia: date) -> tuple[datetime, datetime]:
    inicio = datetime.combine(dia, time.min, tzinfo=ZONA)
    return inicio, inicio + timedelta(days=1)


def registrar_ingreso(db: Session, gimnasio_id: int, usuario_id: int, socio_id: int) -> Asistencia:
    socio = obtener_socio(db, gimnasio_id, socio_id)
    desde = datetime.now(ZONA) - timedelta(hours=1)
    reciente = db.scalar(
        select(func.count())
        .select_from(Asistencia)
        .where(Asistencia.socio_id == socio.id, Asistencia.fecha_hora >= desde)
    )
    if reciente:
        raise IngresoReciente
    ingreso = Asistencia(
        socio_id=socio.id,
        registrada_por=usuario_id,
        fecha_hora=datetime.now(ZONA),
    )
    db.add(ingreso)
    db.commit()
    db.refresh(ingreso)
    recalcular_socio(db, gimnasio_id, socio.id)
    return ingreso


def listar_dia(db: Session, gimnasio_id: int, dia: date | None = None) -> list[Asistencia]:
    inicio, fin = _rango(dia or hoy())
    return list(
        db.scalars(
            select(Asistencia)
            .join(Socio)
            .options(joinedload(Asistencia.socio).joinedload(Socio.tipo_membresia))
            .where(
                Socio.gimnasio_id == gimnasio_id,
                Asistencia.fecha_hora >= inicio,
                Asistencia.fecha_hora < fin,
            )
            .order_by(Asistencia.fecha_hora.desc(), Asistencia.id.desc())
        )
        .unique()
        .all()
    )


def listar_de_socio(
    db: Session,
    gimnasio_id: int,
    socio_id: int,
    desde: date | None = None,
    hasta: date | None = None,
) -> list[Asistencia]:
    obtener_socio(db, gimnasio_id, socio_id)
    consulta = (
        select(Asistencia)
        .options(joinedload(Asistencia.socio).joinedload(Socio.tipo_membresia))
        .where(Asistencia.socio_id == socio_id)
        .order_by(Asistencia.fecha_hora.desc(), Asistencia.id.desc())
    )
    if desde is not None:
        consulta = consulta.where(Asistencia.fecha_hora >= datetime.combine(desde, time.min, tzinfo=ZONA))
    if hasta is not None:
        consulta = consulta.where(
            Asistencia.fecha_hora < datetime.combine(hasta + timedelta(days=1), time.min, tzinfo=ZONA)
        )
    return list(db.scalars(consulta).unique().all())

