from datetime import date

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import require_staff
from app.core.database import get_db
from app.models import Socio, Usuario
from app.schemas.socios import (
    SocioCreate,
    SocioOut,
    SocioUpdate,
    TipoMembresiaCreate,
    TipoMembresiaOut,
)
from app.services.scores import asegurar_scores, dias_sin_asistir, mapa_ultimas
from app.services.socios import (
    ContactoRequerido,
    DniDuplicado,
    MembresiaInvalida,
    MembresiaSinPago,
    PeriodoInvalido,
    SocioNoEncontrado,
    actualizar_socio,
    crear_socio,
    crear_tipo_membresia,
    listar_socios,
    listar_tipos_membresia,
    mapa_vencimientos,
    obtener_socio,
)

router = APIRouter(tags=["socios"])


def _cuenta(vencimiento: date | None) -> str:
    if vencimiento is None:
        return "Sin pagos"
    if vencimiento < date.today():
        return "Vencido"
    return "Al día"


def _socio_out(socio: Socio, vencimiento: date | None, score, ultima) -> SocioOut:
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
        importe_mensual=socio.tipo_membresia.importe_mensual,
        fecha_vencimiento=vencimiento,
        estado_cuenta=_cuenta(vencimiento),
        score=None if score is None else score.valor,
        categoria_riesgo=None if score is None else score.categoria,
        tendencia=None if score is None else score.tendencia,
        dias_sin_asistir=dias_sin_asistir(socio.fecha_alta, ultima),
        ultima_asistencia=ultima,
    )


def _socios_out(db: Session, socios: list[Socio]) -> list[SocioOut]:
    if not socios:
        return []
    scores = asegurar_scores(db, socios[0].gimnasio_id)
    ultimas = mapa_ultimas(db, socios[0].gimnasio_id)
    fechas = mapa_vencimientos(db, [socio.id for socio in socios])
    return [
        _socio_out(socio, fechas.get(socio.id), scores.get(socio.id), ultimas.get(socio.id))
        for socio in socios
    ]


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


def _error_de_socio(error: Exception) -> HTTPException:
    if isinstance(error, MembresiaInvalida):
        return HTTPException(status_code=400, detail="El plan no es válido")
    if isinstance(error, DniDuplicado):
        return HTTPException(status_code=409, detail="El DNI ya está registrado")
    if isinstance(error, SocioNoEncontrado):
        return HTTPException(status_code=404, detail="El socio no existe")
    if isinstance(error, ContactoRequerido):
        return HTTPException(status_code=422, detail="Indicá un teléfono o un email")
    if isinstance(error, MembresiaSinPago):
        return HTTPException(status_code=422, detail="La membresía está activa mientras el pago la cubre")
    if isinstance(error, PeriodoInvalido):
        return HTTPException(status_code=422, detail="Una clase cubre un solo día")
    raise error


@router.post("/socios", response_model=SocioOut)
def alta_socio(
    body: SocioCreate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> SocioOut:
    try:
        socio = crear_socio(db, usuario.gimnasio_id, usuario.id, body)
    except (MembresiaInvalida, DniDuplicado, PeriodoInvalido) as error:
        raise _error_de_socio(error) from error
    return _socios_out(db, [socio])[0]


@router.get("/socios", response_model=list[SocioOut])
def listado_socios(
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> list[SocioOut]:
    return _socios_out(db, listar_socios(db, usuario.gimnasio_id))


@router.get("/socios/{socio_id}", response_model=SocioOut)
def ficha_socio(
    socio_id: int,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> SocioOut:
    try:
        socio = obtener_socio(db, usuario.gimnasio_id, socio_id)
    except SocioNoEncontrado as error:
        raise _error_de_socio(error) from error
    return _socios_out(db, [socio])[0]


@router.patch("/socios/{socio_id}", response_model=SocioOut)
def modificar_socio(
    socio_id: int,
    body: SocioUpdate,
    db: Session = Depends(get_db),
    usuario: Usuario = Depends(require_staff),
) -> SocioOut:
    try:
        socio = actualizar_socio(db, usuario.gimnasio_id, socio_id, body)
    except (MembresiaInvalida, DniDuplicado, SocioNoEncontrado, ContactoRequerido, MembresiaSinPago) as error:
        raise _error_de_socio(error) from error
    return _socios_out(db, [socio])[0]
