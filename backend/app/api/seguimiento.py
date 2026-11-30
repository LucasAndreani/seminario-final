import csv
import io

from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import Response
from openpyxl import Workbook
from sqlalchemy import select
from sqlalchemy.orm import Session, selectinload

from app.api.deps import require_admin, require_staff
from app.core.database import get_db
from app.models import ScoreRiesgo, Usuario
from app.schemas.seguimiento import (
    ContactoIn,
    ContactoOut,
    FactorOut,
    MensajeEdit,
    MensajeOut,
    ScoreDetalleOut,
    CapacidadIn,
    CapacidadOut,
    UmbralIn,
    UmbralOut,
)
from app.services.mensajes import (
    MensajeNoDisponible,
    editar_mensaje,
    listar_contactos,
    mensaje_vigente,
    regenerar_mensaje,
    registrar_contacto,
)
from app.services.panel import filas_en_riesgo
from app.services.scores import _capacidad, _umbral, asegurar_scores, guardar_capacidad, guardar_umbral
from app.services.socios import SocioNoEncontrado, obtener_socio

router = APIRouter(tags=["seguimiento"])
COLUMNAS = ["Nombre", "Apellido", "Teléfono", "Email", "Última asistencia", "Score"]


def _contacto(contacto, usuario: str) -> ContactoOut:
    return ContactoOut(
        id=contacto.id,
        fecha=contacto.fecha,
        canal=contacto.canal,
        respondio=contacto.respondio,
        observacion=contacto.observacion,
        usuario=usuario,
    )


@router.get("/configuracion/umbral", response_model=UmbralOut)
def leer_umbral(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> UmbralOut:
    dias = _umbral(db, usuario.gimnasio_id)
    db.commit()
    return UmbralOut(dias=dias)


@router.put("/configuracion/umbral", response_model=UmbralOut)
def actualizar_umbral(
    datos: UmbralIn,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_admin),
) -> UmbralOut:
    return UmbralOut(dias=guardar_umbral(db, usuario.gimnasio_id, datos.dias))


@router.get("/configuracion/capacidad", response_model=CapacidadOut)
def leer_capacidad(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> CapacidadOut:
    personas = _capacidad(db, usuario.gimnasio_id)
    db.commit()
    return CapacidadOut(personas=personas)


@router.put("/configuracion/capacidad", response_model=CapacidadOut)
def actualizar_capacidad(
    datos: CapacidadIn,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_admin),
) -> CapacidadOut:
    return CapacidadOut(personas=guardar_capacidad(db, usuario.gimnasio_id, datos.personas))


@router.get("/socios/en-riesgo/export")
def exportar_en_riesgo(
    formato: str = "csv",
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_admin),
) -> Response:
    if formato not in {"csv", "xlsx"}:
        raise HTTPException(status_code=422, detail="El formato tiene que ser csv o xlsx")
    filas = filas_en_riesgo(db, usuario.gimnasio_id)
    if not filas:
        raise HTTPException(status_code=409, detail="No hay socios en riesgo para exportar")
    if formato == "csv":
        buffer = io.StringIO()
        writer = csv.writer(buffer)
        writer.writerow(COLUMNAS)
        for fila in filas:
            writer.writerow(
                [fila["nombre"], fila["apellido"], fila["telefono"], fila["email"], fila["ultima_asistencia"], fila["score"]]
            )
        return Response(
            buffer.getvalue().encode("utf-8-sig"),
            media_type="text/csv; charset=utf-8",
            headers={"Content-Disposition": 'attachment; filename="socios-en-riesgo.csv"'},
        )
    libro = Workbook()
    hoja = libro.active
    hoja.title = "En riesgo"
    hoja.append(COLUMNAS)
    for fila in filas:
        hoja.append([fila["nombre"], fila["apellido"], fila["telefono"], fila["email"], fila["ultima_asistencia"], int(fila["score"])])
    salida = io.BytesIO()
    libro.save(salida)
    return Response(
        salida.getvalue(),
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": 'attachment; filename="socios-en-riesgo.xlsx"'},
    )


@router.get("/socios/{socio_id}/score", response_model=ScoreDetalleOut)
def score_socio(
    socio_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> ScoreDetalleOut:
    try:
        socio = obtener_socio(db, usuario.gimnasio_id, socio_id)
    except SocioNoEncontrado as error:
        raise HTTPException(status_code=404, detail="El socio no existe") from error
    asegurar_scores(db, usuario.gimnasio_id)
    mensaje = mensaje_vigente(db, socio)
    score = db.scalar(
        select(ScoreRiesgo)
        .where(ScoreRiesgo.socio_id == socio_id)
        .options(selectinload(ScoreRiesgo.factores))
        .order_by(ScoreRiesgo.fecha_calculo.desc(), ScoreRiesgo.id.desc())
    )
    if score is None:
        return ScoreDetalleOut(valor=None, categoria=None, tendencia=None, factores=[], mensaje=None)
    return ScoreDetalleOut(
        valor=score.valor,
        categoria=score.categoria,
        tendencia=score.tendencia,
        factores=[FactorOut(factor=factor.factor, aporte=factor.aporte, detalle=factor.detalle) for factor in score.factores],
        mensaje=None
        if mensaje is None
        else MensajeOut(id=mensaje.id, texto=mensaje.texto, fecha_generacion=mensaje.fecha_generacion),
    )


@router.post("/socios/{socio_id}/mensaje/regenerar", response_model=MensajeOut)
def regenerar(
    socio_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> MensajeOut:
    try:
        mensaje = regenerar_mensaje(db, usuario.gimnasio_id, socio_id)
    except SocioNoEncontrado as error:
        raise HTTPException(status_code=404, detail="El socio no existe") from error
    except MensajeNoDisponible as error:
        raise HTTPException(status_code=409, detail="El socio no está en riesgo") from error
    return MensajeOut(id=mensaje.id, texto=mensaje.texto, fecha_generacion=mensaje.fecha_generacion)


@router.patch("/socios/{socio_id}/mensaje", response_model=MensajeOut)
def editar(
    socio_id: int,
    datos: MensajeEdit,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> MensajeOut:
    try:
        mensaje = editar_mensaje(db, usuario.gimnasio_id, socio_id, datos.texto)
    except SocioNoEncontrado as error:
        raise HTTPException(status_code=404, detail="El socio no existe") from error
    except MensajeNoDisponible as error:
        raise HTTPException(status_code=409, detail="No hay un mensaje para editar") from error
    return MensajeOut(id=mensaje.id, texto=mensaje.texto, fecha_generacion=mensaje.fecha_generacion)


@router.get("/socios/{socio_id}/contactos", response_model=list[ContactoOut])
def contactos(
    socio_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> list[ContactoOut]:
    try:
        filas = listar_contactos(db, usuario.gimnasio_id, socio_id)
    except SocioNoEncontrado as error:
        raise HTTPException(status_code=404, detail="El socio no existe") from error
    return [_contacto(fila, fila.usuario.nombre_usuario) for fila in filas]


@router.post("/socios/{socio_id}/contactos", response_model=ContactoOut)
def crear_contacto(
    socio_id: int,
    datos: ContactoIn,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> ContactoOut:
    try:
        contacto = registrar_contacto(
            db,
            usuario.gimnasio_id,
            socio_id,
            usuario.id,
            datos.canal,
            datos.respondio,
            datos.observacion,
        )
    except SocioNoEncontrado as error:
        raise HTTPException(status_code=404, detail="El socio no existe") from error
    return _contacto(contacto, usuario.nombre_usuario)
