from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import require_staff
from app.core.database import get_db
from app.models import Socio, Usuario
from app.schemas.socios import SocioCreate, SocioOut, TipoMembresiaCreate, TipoMembresiaOut
from app.services.socios import (
    DniDuplicado,
    MembresiaInvalida,
    crear_socio,
    crear_tipo_membresia,
    listar_socios,
    listar_tipos_membresia,
)

router = APIRouter(tags=["socios"])


def _socio_out(socio: Socio) -> SocioOut:
    return SocioOut(
        id=socio.id,
        nombre=socio.nombre,
        apellido=socio.apellido,
        dni=socio.dni,
        telefono=socio.telefono,
        email=socio.email,
        fecha_alta=socio.fecha_alta,
        estado=socio.estado,
        tipo_membresia_id=socio.tipo_membresia_id,
        tipo_membresia_nombre=socio.tipo_membresia.nombre,
    )


@router.post("/tipos-membresia", response_model=TipoMembresiaOut)
def alta_tipo_membresia(
    body: TipoMembresiaCreate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> TipoMembresiaOut:
    return crear_tipo_membresia(db, usuario.gimnasio_id, body)


@router.get("/tipos-membresia", response_model=list[TipoMembresiaOut])
def listado_tipos_membresia(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> list:
    return listar_tipos_membresia(db, usuario.gimnasio_id)


@router.post("/socios", response_model=SocioOut)
def alta_socio(
    body: SocioCreate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> SocioOut:
    try:
        socio = crear_socio(db, usuario.gimnasio_id, body)
    except MembresiaInvalida:
        raise HTTPException(status_code=400, detail="El tipo de membresía no es válido")
    except DniDuplicado:
        raise HTTPException(status_code=409, detail="El DNI ya está registrado")
    return _socio_out(socio)


@router.get("/socios", response_model=list[SocioOut])
def listado_socios(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> list[SocioOut]:
    return [_socio_out(socio) for socio in listar_socios(db, usuario.gimnasio_id)]
