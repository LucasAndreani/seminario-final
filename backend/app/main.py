from fastapi import FastAPI

from app.api.auth import router as auth_router
from app.api.pagos import router as pagos_router
from app.api.socios import router as socios_router

app = FastAPI(title="GymMaximum API")
app.include_router(auth_router)
app.include_router(socios_router)
app.include_router(pagos_router)


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok"}
