from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str = (
        "postgresql+psycopg://gymmaximum:gymmaximum@localhost:5432/gymmaximum"
    )
    jwt_secret: str = "gymmaximum-dev-secret"
    jwt_expire_minutes: int = 480
    seed_gimnasio_nombre: str = "Gym Maximum"
    seed_admin_user: str = "admin"
    seed_admin_password: str = "gymmaximum"

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()
