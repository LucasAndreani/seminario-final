import jwt
from fastapi import Depends, HTTPException
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.core.security import decode_access_token
from app.models import Usuario
from app.models.enums import Rol

_ROLES_PANEL = {Rol.ADMINISTRADOR.value, Rol.RECEPCIONISTA.value}

bearer_scheme = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
    db: Session = Depends(get_db),
) -> Usuario:
    if credentials is None:
        raise HTTPException(status_code=401, detail="No autenticado")
    try:
        payload = decode_access_token(credentials.credentials)
        usuario_id = int(payload["sub"])
    except (jwt.PyJWTError, KeyError, ValueError):
        raise HTTPException(status_code=401, detail="Token inválido o vencido")
    usuario = db.scalar(select(Usuario).where(Usuario.id == usuario_id))
    if usuario is None or not usuario.activo:
        raise HTTPException(status_code=401, detail="La cuenta está inactiva")
    return usuario


def require_staff(usuario: Usuario = Depends(get_current_user)) -> Usuario:
    if usuario.rol not in _ROLES_PANEL:
        raise HTTPException(status_code=403, detail="No tiene permiso para esta operación")
    return usuario


def require_admin(usuario: Usuario = Depends(require_staff)) -> Usuario:
    if usuario.rol != Rol.ADMINISTRADOR.value:
        raise HTTPException(status_code=403, detail="Solo el administrador puede hacer esta operación")
    return usuario
