from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import require_staff
from app.core.database import get_db
from app.models import Asistencia, Usuario
from app.schemas.panel import AsistenciaCreate, AsistenciaOut, DiarioOut
from app.services.asistencias import IngresoReciente, listar_de_socio, listar_dia, registrar_ingreso
from app.services.scores import ZONA, asegurar_scores, hoy
from app.services.socios import SocioNoEncontrado

router = APIRouter(tags=["asistencias"])


def _salida(ingreso: Asistencia, score: int, estado: str) -> AsistenciaOut:
    local = ingreso.fecha_hora.astimezone(ZONA)
    return AsistenciaOut(
        id=ingreso.id,
        socio_id=ingreso.socio_id,
        nombre=ingreso.socio.nombre,
        apellido=ingreso.socio.apellido,
        dni=ingreso.socio.dni,
        fecha=local.date().isoformat(),
        hora=local.strftime("%H:%M"),
        area=ingreso.socio.tipo_membresia.nombre,
        estado=estado,
        score=score,
    )


def _armar(db: Session, gimnasio_id: int, ingresos: list[Asistencia]) -> list[AsistenciaOut]:
    scores = asegurar_scores(db, gimnasio_id)
    salida = []
    for ingreso in ingresos:
        score = scores.get(ingreso.socio_id)
        salida.append(
            _salida(
                ingreso,
                score.valor if score else 1,
                score.categoria if score else ingreso.socio.estado,
            )
        )
    return salida


@router.post("/asistencias", response_model=AsistenciaOut)
def alta_asistencia(
    body: AsistenciaCreate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> AsistenciaOut:
    try:
        ingreso = registrar_ingreso(db, usuario.gimnasio_id, usuario.id, body.socio_id)
    except SocioNoEncontrado as error:
        raise HTTPException(status_code=404, detail="El socio no existe") from error
    except IngresoReciente as error:
        raise HTTPException(status_code=409, detail="Ese socio ya ingresó en la última hora") from error
    db.refresh(ingreso)
    armado = _armar(db, usuario.gimnasio_id, [ingreso])
    return armado[0]


@router.get("/asistencias", response_model=DiarioOut)
def diario(
    fecha: date | None = None,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> DiarioOut:
    dia = fecha or hoy()
    ingresos = listar_dia(db, usuario.gimnasio_id, dia)
    armado = _armar(db, usuario.gimnasio_id, ingresos)
    return DiarioOut(fecha=dia.isoformat(), total=len(armado), ingresos=armado)


@router.get("/socios/{socio_id}/asistencias", response_model=list[AsistenciaOut])
def historial_socio(
    socio_id: int,
    desde: date | None = None,
    hasta: date | None = None,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> list[AsistenciaOut]:
    try:
        ingresos = listar_de_socio(db, usuario.gimnasio_id, socio_id, desde, hasta)
    except SocioNoEncontrado as error:
        raise HTTPException(status_code=404, detail="El socio no existe") from error
    return _armar(db, usuario.gimnasio_id, ingresos)
