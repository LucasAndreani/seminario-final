from sqlalchemy import select

from app.core.config import settings
from app.core.database import SessionLocal
from app.core.security import hash_password
from app.models import Gimnasio, Usuario
from app.models.enums import Rol


def main() -> None:
    db = SessionLocal()
    try:
        gimnasio = db.scalar(select(Gimnasio).where(Gimnasio.nombre == settings.seed_gimnasio_nombre))
        if gimnasio is None:
            gimnasio = Gimnasio(nombre=settings.seed_gimnasio_nombre)
            db.add(gimnasio)
            db.flush()
        admin = db.scalar(select(Usuario).where(Usuario.nombre_usuario == settings.seed_admin_user))
        if admin is None:
            db.add(
                Usuario(
                    gimnasio_id=gimnasio.id,
                    nombre_usuario=settings.seed_admin_user,
                    password_hash=hash_password(settings.seed_admin_password),
                    rol=Rol.ADMINISTRADOR.value,
                    activo=True,
                )
            )
        db.commit()
    finally:
        db.close()


if __name__ == "__main__":
    main()
