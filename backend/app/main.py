from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.asistencias import router as asistencias_router
from app.api.auth import router as auth_router
from app.api.pagos import router as pagos_router
from app.api.panel import router as panel_router
from app.api.socios import router as socios_router

app = FastAPI(title="GymMaximum API")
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


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
