export type Sesion = {
  token: string;
  nombre_usuario: string;
  rol: string;
};

export type Socio = {
  id: number;
  nombre: string;
  apellido: string;
  dni: string;
  telefono: string | null;
  email: string | null;
  fecha_alta: string;
  estado: string;
  tipo_membresia_id: number;
  tipo_membresia_nombre: string;
  importe_mensual: string;
  fecha_vencimiento: string | null;
  estado_cuenta: string;
  score: number | null;
  categoria_riesgo: string | null;
  tendencia: string | null;
  dias_sin_asistir: number;
  ultima_asistencia: string | null;
};

export type Asistencia = {
  id: number;
  socio_id: number;
  nombre: string;
  apellido: string;
  dni: string;
  fecha: string;
  hora: string;
  area: string;
  estado: string;
  score: number;
};

export type Diario = {
  fecha: string;
  total: number;
  ingresos: Asistencia[];
};

export type PlanIngreso = {
  nombre: string;
  importe: string;
};

export type ComparacionRetencion = {
  clave: string;
  etiqueta: string;
  referencia: string;
  base: number | null;
  variacion: number | null;
  socios: number | null;
  total: number | null;
};

export type Dashboard = {
  periodo: string;
  retencion: number | null;
  retencion_socios: number | null;
  retencion_total: number | null;
  retencion_variacion: number | null;
  retencion_comparaciones: ComparacionRetencion[];
  activos: number;
  activos_variacion: number | null;
  en_riesgo: number;
  inactivos: number;
  inactivos_variacion: number | null;
  vencidos: number;
  monto_vencido: string;
  ingresos: {
    proyectado: string | null;
    cobrado: string;
    socios_cobrados: number;
    pendiente: string;
    socios_pendientes: number;
    porcentaje: number;
    ajustada: boolean;
    aviso: string | null;
    por_plan: PlanIngreso[];
  };
  alertas: { socio_id: number; nombre: string; detalle: string; score: number }[];
};

export type PuntoRetencion = {
  mes: string;
  corto: string;
  tasa: number | null;
};

export type Metricas = {
  periodo: string;
  rango_desde: string;
  rango_hasta: string;
  checkins: number;
  checkins_variacion: number | null;
  retencion: number | null;
  retencion_socios: number | null;
  retencion_total: number | null;
  retencion_variacion: number | null;
  retencion_comparaciones: ComparacionRetencion[];
  alerta_retencion: string | null;
  ocupacion_pico: number | null;
  ocupacion_variacion: number | null;
  socios_activos: number;
  socios_variacion: number | null;
  dias: string[];
  horas: string[];
  celdas: number[][];
  retencion_meses: PuntoRetencion[];
};

export type FactorScore = {
  factor: string;
  aporte: string;
  detalle: string | null;
};

export type MensajeReactivacion = {
  id: number;
  texto: string;
  fecha_generacion: string;
};

export type ScoreDetalle = {
  valor: number | null;
  categoria: string | null;
  tendencia: string | null;
  factores: FactorScore[];
  mensaje: MensajeReactivacion | null;
};

export type Contacto = {
  id: number;
  fecha: string;
  canal: string;
  respondio: boolean;
  observacion: string | null;
  usuario: string;
};

export type Vencimiento = {
  socio_id: number;
  nombre: string;
  apellido: string;
  dni: string;
  fecha_vencimiento: string;
  monto: string;
  estado_cuenta: string;
};

export type TipoMembresia = {
  id: number;
  nombre: string;
  importe_mensual: string;
  por_clase: boolean;
  activa: boolean;
};

export type Pago = {
  id: number;
  socio_id: number;
  importe: string;
  fecha_pago: string;
  periodo_desde: string;
  periodo_hasta: string;
  fecha_vencimiento: string;
  estado_cuenta: string;
  plan: string | null;
};

const CLAVE = "gymmaximum-sesion";

export function leerSesion(): Sesion | null {
  const guardada = localStorage.getItem(CLAVE);
  if (!guardada) return null;
  try {
    const sesion = JSON.parse(guardada) as Sesion;
    if (!sesion.token || sesion.rol === "socio") return null;
    return sesion;
  } catch {
    return null;
  }
}

export function guardarSesion(sesion: Sesion) {
  localStorage.setItem(CLAVE, JSON.stringify(sesion));
}

export function cerrarSesion() {
  localStorage.removeItem(CLAVE);
}

function mensajeError(body: unknown): string {
  if (!body || typeof body !== "object" || !("detail" in body)) {
    return "No se pudo completar la operación";
  }
  const detail = (body as { detail: unknown }).detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) {
    return detail
      .map((item) => {
        if (item && typeof item === "object" && "msg" in item) {
          return String(item.msg).replace(/^Value error,\s*/i, "");
        }
        return String(item);
      })
      .join(". ");
  }
  return "No se pudo completar la operación";
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const sesion = leerSesion();
  const headers = new Headers(init.headers);
  if (init.body) headers.set("Content-Type", "application/json");
  if (sesion) headers.set("Authorization", `Bearer ${sesion.token}`);
  const response = await fetch(`/api${path}`, { ...init, headers });
  if (response.status === 401 && path !== "/auth/login") {
    cerrarSesion();
    window.location.assign("/login");
    throw new Error("La sesión venció");
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(mensajeError(body));
  }
  return response.json() as Promise<T>;
}

export async function ingresar(nombreUsuario: string, password: string) {
  const response = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ nombre_usuario: nombreUsuario, password }),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(mensajeError(body));
  const token = (body as { access_token: string; rol: string }).access_token;
  const rol = (body as { rol: string }).rol;
  if (rol === "socio") {
    throw new Error("Esta cuenta no entra al panel");
  }
  const me = await fetch("/api/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  const usuario = (await me.json()) as { nombre_usuario: string; rol: string };
  guardarSesion({ token, nombre_usuario: usuario.nombre_usuario, rol: usuario.rol });
}

export async function descargar(path: string, nombre: string) {
  const sesion = leerSesion();
  const response = await fetch(`/api${path}`, {
    headers: sesion ? { Authorization: `Bearer ${sesion.token}` } : {},
  });
  if (response.status === 401) {
    cerrarSesion();
    window.location.assign("/login");
    throw new Error("La sesión venció");
  }
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(mensajeError(body));
  }
  const blob = await response.blob();
  const url = URL.createObjectURL(blob);
  const enlace = document.createElement("a");
  enlace.href = url;
  enlace.download = nombre;
  enlace.click();
  URL.revokeObjectURL(url);
}

export function fecha(valor: string | null) {
  if (!valor) return "—";
  const [anio, mes, dia] = valor.split("-");
  return `${dia}/${mes}/${anio}`;
}

export function textoPago(pago: {
  fecha_pago: string;
  periodo_desde: string;
  periodo_hasta: string;
  plan?: string | null;
}) {
  const plan = pago.plan ? `, plan ${pago.plan}` : "";
  if (pago.periodo_desde === pago.periodo_hasta) {
    return `Pagado el ${fecha(pago.fecha_pago)}${plan}, cubre ese día`;
  }
  if (pago.fecha_pago === pago.periodo_desde) {
    return `Pagado el ${fecha(pago.fecha_pago)}${plan}, cubre hasta el ${fecha(pago.periodo_hasta)}`;
  }
  return `Pagado el ${fecha(pago.fecha_pago)}${plan}, cubre del ${fecha(pago.periodo_desde)} al ${fecha(pago.periodo_hasta)}`;
}

export function vigente(valor: string | null) {
  if (!valor) return false;
  const hoy = new Date();
  const iso = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;
  return valor >= iso;
}

export function pagoDe(estadoCuenta: string) {
  return estadoCuenta === "Al día" ? "Al día" : "Vencido";
}

export function actividadDe(score: number | null) {
  if (score === null) return null;
  if (score >= 10) return { etiqueta: "Inactivo", detalle: "" };
  if (score >= 6) return { etiqueta: "En riesgo", detalle: "Hace días que no viene. Conviene contactarlo." };
  if (score >= 4) return { etiqueta: "Activo", detalle: "La asistencia aflojó, pero sigue viniendo." };
  return { etiqueta: "Activo", detalle: "Viene seguido y mantiene la rutina." };
}

export function clasePago(estadoCuenta: string) {
  return estadoCuenta === "Al día" ? "text-[#15803d]" : "text-[#dc2626]";
}

export function pastillaPago(estadoCuenta: string) {
  return estadoCuenta === "Al día" ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#fee2e2] text-[#b91c1c]";
}

export function claseActividad(etiqueta: string) {
  if (etiqueta === "Activo") return "text-[#15803d]";
  if (etiqueta === "En riesgo") return "text-[#dc2626]";
  return "text-[#64748b]";
}

export function pesos(valor: string | number) {
  return Number(valor).toLocaleString("es-AR", {
    style: "currency",
    currency: "ARS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
}

export function entero(valor: number) {
  return valor.toLocaleString("es-AR");
}

export function tasa(valor: number | null) {
  if (valor === null) return "—";
  return `${valor.toLocaleString("es-AR", { maximumFractionDigits: 1 })}%`;
}

export function cambio(valor: number | null, referencia = "mes anterior") {
  if (valor === null) return `sin ${referencia}`;
  const signo = valor > 0 ? "+" : "";
  return `${signo}${valor.toLocaleString("es-AR", { maximumFractionDigits: 1 })}% vs ${referencia}`;
}

function cifra(valor: number) {
  return valor.toLocaleString("es-AR", { maximumFractionDigits: 1 });
}

export function deSocios(retenidos: number | null, total: number | null) {
  if (retenidos === null || total === null) return "";
  const etiqueta = total === 1 ? "socio" : "socios";
  return `${cifra(retenidos)} de ${cifra(total)} ${etiqueta}`;
}

export function detalleRetencion(item: ComparacionRetencion | undefined) {
  if (!item || item.variacion === null) return "sin datos de ese período";
  const cuenta = deSocios(item.socios, item.total);
  const cambioTexto = cambio(item.variacion, item.referencia);
  return cuenta ? `${cambioTexto} (${cuenta})` : cambioTexto;
}

export function textoRetencion(
  actual: number | null,
  socios: number | null,
  total: number | null,
  item: ComparacionRetencion | undefined,
) {
  if (actual === null || socios === null || total === null) return "";
  const ahora = `Siguen al día ${deSocios(socios, total)} (${tasa(actual)}).`;
  if (!item || item.base === null || item.socios === null || item.total === null) {
    return `${ahora} Todavía no hay socios en ese período para comparar.`;
  }
  const frase = item.referencia.charAt(0).toUpperCase() + item.referencia.slice(1);
  return `${ahora} ${frase}: ${deSocios(item.socios, item.total)} (${tasa(item.base)}).`;
}

export function avisoRetencion(
  actual: number | null,
  item: ComparacionRetencion | undefined,
) {
  if (!item || actual === null || item.base === null || item.base - actual <= 5) return false;
  return true;
}

export function fechaHora(valor: string | null) {
  if (!valor) return "—";
  return `${fecha(valor.slice(0, 10))} ${valor.slice(11, 16)}`;
}

export function textoAsistencia(dias: number, ultima: string | null) {
  if (ultima) {
    const hoy = new Date();
    const iso = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`;
    if (ultima.slice(0, 10) === iso) return "Asistió hoy";
    return `Sin asistir hace ${dias} días`;
  }
  if (dias === 0) return "Sin ingresos";
  return `Sin ingresos desde el alta, hace ${dias} días`;
}
