from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    database_url: str = (
        "postgresql+psycopg://gymmaximum:gymmaximum@localhost:5432/gymmaximum"
    )

    model_config = SettingsConfigDict(env_file=".env", extra="ignore")


settings = Settings()
