from datetime import date

from sqlalchemy import select
from sqlalchemy.orm import Session, joinedload

from app.models import Socio, TipoMembresia
from app.models.enums import EstadoSocio
from app.schemas.socios import SocioCreate, TipoMembresiaCreate


class DniDuplicado(Exception):
    pass


class MembresiaInvalida(Exception):
    pass


def crear_tipo_membresia(
    db: Session, gimnasio_id: int, datos: TipoMembresiaCreate
) -> TipoMembresia:
    tipo = TipoMembresia(
        gimnasio_id=gimnasio_id,
        nombre=datos.nombre,
        importe_mensual=datos.importe_mensual,
        activa=True,
    )
    db.add(tipo)
    db.commit()
    db.refresh(tipo)
    return tipo


def listar_tipos_membresia(db: Session, gimnasio_id: int) -> list[TipoMembresia]:
    return list(
        db.scalars(
            select(TipoMembresia)
            .where(TipoMembresia.gimnasio_id == gimnasio_id)
            .order_by(TipoMembresia.nombre)
        ).all()
    )


def crear_socio(db: Session, gimnasio_id: int, datos: SocioCreate) -> Socio:
    tipo = db.scalar(
        select(TipoMembresia).where(
            TipoMembresia.id == datos.tipo_membresia_id,
            TipoMembresia.gimnasio_id == gimnasio_id,
        )
    )
    if tipo is None or not tipo.activa:
        raise MembresiaInvalida
    existente = db.scalar(
        select(Socio.id).where(Socio.gimnasio_id == gimnasio_id, Socio.dni == datos.dni)
    )
    if existente is not None:
        raise DniDuplicado
    socio = Socio(
        gimnasio_id=gimnasio_id,
        tipo_membresia_id=tipo.id,
        nombre=datos.nombre,
        apellido=datos.apellido,
        dni=datos.dni,
        telefono=datos.telefono,
        email=datos.email,
        fecha_alta=date.today(),
        estado=EstadoSocio.ACTIVO.value,
    )
    db.add(socio)
    db.commit()
    return db.scalars(
        select(Socio).options(joinedload(Socio.tipo_membresia)).where(Socio.id == socio.id)
    ).unique().one()


def listar_socios(db: Session, gimnasio_id: int) -> list[Socio]:
    return list(
        db.scalars(
            select(Socio)
            .options(joinedload(Socio.tipo_membresia))
            .where(Socio.gimnasio_id == gimnasio_id)
            .order_by(Socio.apellido, Socio.nombre)
        )
        .unique()
        .all()
    )
