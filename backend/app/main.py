import asyncio
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.asistencias import router as asistencias_router
from app.api.auth import router as auth_router
from app.api.pagos import router as pagos_router
from app.api.panel import router as panel_router
from app.api.seguimiento import router as seguimiento_router
from app.api.socios import router as socios_router


async def _recalcular_periodico() -> None:
    from app.services.scores import recalcular_gimnasios

    while True:
        await asyncio.sleep(24 * 60 * 60)
        await asyncio.to_thread(recalcular_gimnasios, forzar=True)


@asynccontextmanager
async def vida(_app: FastAPI):
    from app.services.esquema import asegurar_esquema
    from app.services.scores import recalcular_gimnasios

    await asyncio.to_thread(asegurar_esquema)
    await asyncio.to_thread(recalcular_gimnasios, forzar=True)
    tarea = asyncio.create_task(_recalcular_periodico())
    yield
    tarea.cancel()
    try:
        await tarea
    except asyncio.CancelledError:
        pass


app = FastAPI(title="GymMaximum API", lifespan=vida)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(auth_router)
app.include_router(socios_router)
app.include_router(pagos_router)
app.include_router(asistencias_router)
app.include_router(panel_router)
app.include_router(seguimiento_router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
