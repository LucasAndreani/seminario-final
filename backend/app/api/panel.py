from datetime import date, timedelta

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import require_staff
from app.core.database import get_db
from app.models import Usuario
from app.schemas.panel import DashboardOut, MetricasOut, VencimientoOut
from app.services.panel import listar_vencimientos, metricas, resumen
from app.services.scores import hoy

router = APIRouter(tags=["panel"])


@router.get("/dashboard", response_model=DashboardOut)
def dashboard(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> DashboardOut:
    return resumen(db, usuario.gimnasio_id)


@router.get("/vencimientos", response_model=list[VencimientoOut])
def vencimientos(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> list[VencimientoOut]:
    return listar_vencimientos(db, usuario.gimnasio_id)


@router.get("/metricas", response_model=MetricasOut)
def metricas_panel(
    rango: str | None = None,
    desde: date | None = None,
    hasta: date | None = None,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> MetricasOut:
    if rango == "semana":
        hasta = hoy()
        desde = hasta - timedelta(days=6)
    elif rango == "mes":
        desde = None
        hasta = None
    elif desde is None or hasta is None:
        desde = None
        hasta = None
    elif desde > hasta:
        raise HTTPException(status_code=422, detail="El rango de fechas no es válido")
    return metricas(db, usuario.gimnasio_id, desde, hasta)
