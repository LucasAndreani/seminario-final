from pydantic import BaseModel, ConfigDict


class LoginRequest(BaseModel):
    nombre_usuario: str
    password: str


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    rol: str


class UsuarioActual(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    nombre_usuario: str
    rol: str
    gimnasio_id: int
    socio_id: int | None
    activo: bool
