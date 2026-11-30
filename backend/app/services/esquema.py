from decimal import Decimal

from sqlalchemy import select, text

from app.core.database import SessionLocal, engine
from app.models import Gimnasio, TipoMembresia

PRECIO_CLASE = Decimal("8000.00")


def asegurar_esquema() -> None:
    with engine.begin() as conn:
        tipo_cols = {
            fila[0]
            for fila in conn.execute(
                text(
                    "SELECT column_name FROM information_schema.columns "
                    "WHERE table_name = 'tipo_membresia'"
                )
            )
        }
        if "por_clase" not in tipo_cols:
            conn.execute(
                text(
                    "ALTER TABLE tipo_membresia "
                    "ADD COLUMN por_clase BOOLEAN NOT NULL DEFAULT false"
                )
            )
        pago_cols = {
            fila[0]
            for fila in conn.execute(
                text(
                    "SELECT column_name FROM information_schema.columns "
                    "WHERE table_name = 'pago'"
                )
            )
        }
        if "tipo_membresia_id" not in pago_cols:
            conn.execute(
                text(
                    "ALTER TABLE pago ADD COLUMN tipo_membresia_id INTEGER "
                    "REFERENCES tipo_membresia(id)"
                )
            )
        conn.execute(text("ALTER TABLE socio DROP CONSTRAINT IF EXISTS ck_socio_estado"))
        conn.execute(
            text(
                "ALTER TABLE socio ADD CONSTRAINT ck_socio_estado "
                "CHECK (estado IN ('Activo', 'Inactivo', 'Vencido'))"
            )
        )
        conn.execute(
            text(
                "UPDATE pago SET tipo_membresia_id = socio.tipo_membresia_id "
                "FROM socio WHERE pago.socio_id = socio.id AND pago.tipo_membresia_id IS NULL"
            )
        )
    db = SessionLocal()
    try:
        for gimnasio_id in db.scalars(select(Gimnasio.id)).all():
            clase = db.scalar(
                select(TipoMembresia).where(
                    TipoMembresia.gimnasio_id == gimnasio_id,
                    TipoMembresia.nombre == "Clase",
                )
            )
            if clase is None:
                db.add(
                    TipoMembresia(
                        gimnasio_id=gimnasio_id,
                        nombre="Clase",
                        importe_mensual=PRECIO_CLASE,
                        por_clase=True,
                        activa=True,
                    )
                )
            else:
                clase.por_clase = True
                clase.activa = True
        db.commit()
    finally:
        db.close()
