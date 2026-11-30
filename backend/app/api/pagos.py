from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import require_staff
from app.core.database import get_db
from app.models import Usuario
from app.schemas.pagos import PagoCreate, PagoOut
from app.services.pagos import listar_pagos, registrar_pago
from app.services.socios import MembresiaInvalida, PeriodoInvalido, SocioNoEncontrado

router = APIRouter(tags=["pagos"])


@router.post("/socios/{socio_id}/pagos", response_model=PagoOut)
def alta_pago(
    socio_id: int,
    body: PagoCreate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> PagoOut:
    try:
        return registrar_pago(db, usuario.gimnasio_id, socio_id, usuario.id, body)
    except SocioNoEncontrado:
        raise HTTPException(status_code=404, detail="El socio no existe")
    except MembresiaInvalida:
        raise HTTPException(status_code=400, detail="El plan no es válido")
    except PeriodoInvalido:
        raise HTTPException(status_code=422, detail="Una clase cubre un solo día")


@router.get("/socios/{socio_id}/pagos", response_model=list[PagoOut])
def historial_pagos(
    socio_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> list[PagoOut]:
    try:
        return listar_pagos(db, usuario.gimnasio_id, socio_id)
    except SocioNoEncontrado:
        raise HTTPException(status_code=404, detail="El socio no existe")
