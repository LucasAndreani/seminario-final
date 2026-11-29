from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import verify_password
from app.models import Usuario


class CredencialesInvalidas(Exception):
    pass


class CuentaInactiva(Exception):
    pass


def autenticar(db: Session, nombre_usuario: str, password: str) -> Usuario:
    usuario = db.scalar(select(Usuario).where(Usuario.nombre_usuario == nombre_usuario))
    if usuario is None or not verify_password(password, usuario.password_hash):
        raise CredencialesInvalidas
    if not usuario.activo:
        raise CuentaInactiva
    return usuario
