from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.api.deps import get_current_user
from app.core.database import get_db
from app.core.security import create_access_token
from app.models import Usuario
from app.schemas.auth import LoginRequest, TokenResponse, UsuarioActual
from app.services.auth import CredencialesInvalidas, CuentaInactiva, autenticar

router = APIRouter(prefix="/auth", tags=["auth"])


@router.post("/login", response_model=TokenResponse)
def login(body: LoginRequest, db: Session = Depends(get_db)) -> TokenResponse:
    try:
        usuario = autenticar(db, body.nombre_usuario, body.password)
    except CredencialesInvalidas:
        raise HTTPException(status_code=401, detail="Las credenciales son incorrectas")
    except CuentaInactiva:
        raise HTTPException(status_code=401, detail="La cuenta está inactiva")
    token = create_access_token(usuario.id, usuario.rol, usuario.gimnasio_id)
    return TokenResponse(access_token=token, rol=usuario.rol)


@router.get("/me", response_model=UsuarioActual)
def me(usuario: Usuario = Depends(get_current_user)) -> Usuario:
    return usuario
