import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { actividadDe, api, claseActividad, clasePago, fecha, pagoDe, type Diario, type Socio, textoAsistencia } from "../api";

function pagoDelIngreso(estado: string) {
  return estado === "Activo" ? "Al día" : "Vencido";
}

export default function RegistroAsistencia({
  compact = false,
  rutaSocio = (id: number) => `/socios/${id}`,
}: {
  compact?: boolean;
  rutaSocio?: (id: number) => string;
}) {
  const [socios, setSocios] = useState<Socio[]>([]);
  const [diario, setDiario] = useState<Diario | null>(null);
  const [busqueda, setBusqueda] = useState("");
  const [elegido, setElegido] = useState<Socio | null>(null);
  const [error, setError] = useState("");

  async function cargar() {
    const [lista, ingresos] = await Promise.all([api<Socio[]>("/socios"), api<Diario>("/asistencias")]);
    setSocios(lista);
    setDiario(ingresos);
  }

  useEffect(() => {
    cargar().catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, []);

  const consulta = busqueda.trim().toLowerCase();
  const coincidencias = consulta
    ? socios
        .filter((socio) => `${socio.nombre} ${socio.apellido} ${socio.dni}`.toLowerCase().includes(consulta))
        .slice(0, 6)
    : [];
  const seleccionado = coincidencias.length === 1 ? coincidencias[0] : elegido;

  async function registrar() {
    if (!seleccionado) {
      setError("Elegí un socio de la lista");
      return;
    }
    setError("");
    try {
      await api("/asistencias", { method: "POST", body: JSON.stringify({ socio_id: seleccionado.id }) });
      setBusqueda("");
      setElegido(null);
      await cargar();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo registrar el ingreso");
    }
  }

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col items-start gap-1">
        <span className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a]">Asistencia</span>
        <span className="font-['Outfit'] text-[14px] text-[#64748b]">
          Recepción · Hoy {diario ? fecha(diario.fecha) : "—"} · {diario?.total ?? 0} check-ins
        </span>
      </div>

      <div className="flex flex-col gap-4">
        <span className="font-['Outfit'] text-[16px] font-[600] text-[#0f172a]">Registrar ingreso</span>
        <span className="font-['Outfit'] text-[13px] text-[#64748b]">
          Buscá por nombre o DNI. La fecha y hora se guardan solas. No se permite otro check-in del mismo socio en 1 hora.
        </span>
        <div className={`flex items-center gap-3 ${compact ? "flex-col items-stretch" : "mobile:flex-col mobile:items-stretch"}`}>
          <input
            value={busqueda}
            onChange={(event) => {
              setBusqueda(event.target.value);
              setElegido(null);
              setError("");
            }}
            placeholder="Nombre o DNI..."
            className={`h-12 border border-solid border-[#e2e8f0] bg-white px-4 font-['Outfit'] text-[16px] text-[#0f172a] outline-none ${compact ? "flex-none" : "flex-1 mobile:flex-none"}`}
          />
          <button
            type="button"
            onClick={registrar}
            className="flex h-12 flex-none items-center justify-center bg-[#0a0a0a] px-5 font-['Outfit'] text-[14px] font-[600] text-white hover:bg-[#262626]"
          >
            Registrar check-in
          </button>
        </div>
        {coincidencias.length > 0 ? (
          <div className="flex flex-col border border-solid border-[#e2e8f0] bg-white">
            {coincidencias.map((socio) => (
              <button
                key={socio.id}
                type="button"
                onClick={() => setElegido(socio)}
                className={`flex items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[#f8fafc] ${
                  seleccionado?.id === socio.id ? "bg-[#f8fafc]" : ""
                }`}
              >
                <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">
                  {socio.nombre} {socio.apellido}
                </span>
                <span className="font-['Outfit'] text-[13px] font-[600]">
                  <span className={clasePago(socio.estado_cuenta)}>{pagoDe(socio.estado_cuenta)}</span>
                  <span className="text-[#94a3b8]"> · </span>
                  <span className={claseActividad(actividadDe(socio.score)?.etiqueta ?? "")}>
                    {actividadDe(socio.score)?.etiqueta ?? "—"}
                  </span>
                </span>
              </button>
            ))}
          </div>
        ) : null}
        {seleccionado ? (
          <div className="flex items-center justify-between gap-4 py-1">
            <div className="flex flex-col items-start gap-0.5">
              <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">
                {seleccionado.nombre} {seleccionado.apellido}
              </span>
              <span className="font-['Outfit'] text-[12px]">
                <span className={clasePago(seleccionado.estado_cuenta)}>{pagoDe(seleccionado.estado_cuenta)}</span>
                <span className="text-[#64748b]">
                  {" "}
                  · {actividadDe(seleccionado.score)?.etiqueta ?? "—"} ·{" "}
                  {textoAsistencia(seleccionado.dias_sin_asistir, seleccionado.ultima_asistencia)}
                </span>
              </span>
            </div>
            <Link to={rutaSocio(seleccionado.id)} className="font-['Outfit'] text-[13px] font-[600] text-[#0a0a0a]">
              Ver ficha
            </Link>
          </div>
        ) : null}
        {error ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span> : null}
      </div>

      <div className="flex flex-col">
        <div className="flex items-center justify-between py-3">
          <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">Diario de hoy</span>
          <span className="font-['Outfit'] text-[12px] font-[500] text-[#64748b]">
            {diario?.total ?? 0} ingresos
          </span>
        </div>
        <div className={`flex items-center gap-4 border-b border-solid border-[#e2e8f0] py-3 ${compact ? "hidden" : "mobile:hidden"}`}>
          <span className="w-16 flex-none font-['Outfit'] text-[12px] font-[600] uppercase tracking-wide text-[#64748b]">Hora</span>
          <span className="min-w-0 flex-1 font-['Outfit'] text-[12px] font-[600] uppercase tracking-wide text-[#64748b]">Socio</span>
          <span className="w-28 flex-none font-['Outfit'] text-[12px] font-[600] uppercase tracking-wide text-[#64748b]">DNI</span>
          <span className="w-36 flex-none font-['Outfit'] text-[12px] font-[600] uppercase tracking-wide text-[#64748b]">Plan</span>
          <span className="w-40 flex-none font-['Outfit'] text-[12px] font-[600] uppercase tracking-wide text-[#64748b]">Pago · Actividad</span>
        </div>
        {diario && diario.ingresos.length === 0 ? (
          <span className="py-4 font-['Outfit'] text-[14px] text-[#64748b]">Todavía no hay ingresos hoy.</span>
        ) : null}
        {diario?.ingresos.map((ingreso) => (
          <Link
            key={ingreso.id}
            to={rutaSocio(ingreso.socio_id)}
            className="flex flex-col border-b border-solid border-[#e2e8f0] py-3.5 hover:bg-[#f8fafc]"
          >
            <div className={`items-center gap-4 ${compact ? "hidden" : "flex mobile:hidden"}`}>
              <span className="w-16 flex-none font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{ingreso.hora}</span>
              <span className="min-w-0 flex-1 font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">
                {ingreso.nombre} {ingreso.apellido}
              </span>
              <span className="w-28 flex-none font-['Outfit'] text-[14px] text-[#475569]">{ingreso.dni}</span>
              <span className="w-36 flex-none font-['Outfit'] text-[14px] text-[#475569]">{ingreso.area}</span>
              <span className="w-40 flex-none font-['Outfit'] text-[14px] font-[500]">
                <span className={ingreso.estado === "Activo" ? "text-[#15803d]" : "text-[#dc2626]"}>{pagoDelIngreso(ingreso.estado)}</span>
                <span className={claseActividad(actividadDe(ingreso.score)?.etiqueta ?? "")}>
                  {` · ${actividadDe(ingreso.score)?.etiqueta ?? "—"}`}
                </span>
              </span>
            </div>
            <div className={`flex-col gap-1 ${compact ? "flex" : "hidden mobile:flex"}`}>
              <div className="flex items-baseline gap-3">
                <span className="flex-none font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{ingreso.hora}</span>
                <span className="min-w-0 font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">
                  {ingreso.nombre} {ingreso.apellido}
                </span>
              </div>
              <span className="font-['Outfit'] text-[13px] font-[500]">
                <span className="text-[#475569]">{ingreso.area} · </span>
                <span className={ingreso.estado === "Activo" ? "text-[#15803d]" : "text-[#dc2626]"}>{pagoDelIngreso(ingreso.estado)}</span>
                <span className={claseActividad(actividadDe(ingreso.score)?.etiqueta ?? "")}>
                  {` · ${actividadDe(ingreso.score)?.etiqueta ?? "—"}`}
                </span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
