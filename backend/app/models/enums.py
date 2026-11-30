import enum


class Rol(str, enum.Enum):
    ADMINISTRADOR = "administrador"
    RECEPCIONISTA = "recepcionista"
    SOCIO = "socio"


class EstadoSocio(str, enum.Enum):
    ACTIVO = "Activo"
    VENCIDO = "Vencido"
    INACTIVO = "Inactivo"


class CategoriaRiesgo(str, enum.Enum):
    ACTIVO = "Activo"
    EN_RIESGO = "En riesgo"
    INACTIVO = "Inactivo"


class TendenciaAsistencia(str, enum.Enum):
    SUBIENDO = "subiendo"
    ESTABLE = "estable"
    BAJANDO = "bajando"
