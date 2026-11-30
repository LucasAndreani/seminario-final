from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.api.deps import require_staff
from app.core.database import get_db
from app.models import Usuario
from app.schemas.panel import DashboardOut, MetricasOut
from app.services.panel import metricas, resumen

router = APIRouter(tags=["panel"])


@router.get("/dashboard", response_model=DashboardOut)
def dashboard(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> DashboardOut:
    return resumen(db, usuario.gimnasio_id)


@router.get("/metricas", response_model=MetricasOut)
def metricas_panel(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> MetricasOut:
    return metricas(db, usuario.gimnasio_id)
