import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { actividadDe, api, claseActividad, clasePago, fecha, pagoDe, type Socio, type TipoMembresia } from "../api";
import { AltaSocio } from "../components/FormulariosSocio";
import MarcoMobile from "../components/MarcoMobile";

const filtros = ["Todos", "Al día", "Vencidos", "Inactivos", "En riesgo"] as const;
type Filtro = (typeof filtros)[number];

function filtroDe(params: URLSearchParams): Filtro {
  if (params.get("segmento") === "En riesgo") return "En riesgo";
  if (params.get("estado") === "Inactivo") return "Inactivos";
  if (params.get("estado") === "Vencido") return "Vencidos";
  if (params.get("estado") === "Activo") return "Al día";
  return "Todos";
}

export default function SociosMobile() {
  const [params, setParams] = useSearchParams();
  const filtro = filtroDe(params);
  const [socios, setSocios] = useState<Socio[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [error, setError] = useState("");
  const [tipos, setTipos] = useState<TipoMembresia[]>([]);
  const [creando, setCreando] = useState(params.get("alta") === "1");
  const [aviso, setAviso] = useState("");

  async function cargar() {
    const [lista, planes] = await Promise.all([
      api<Socio[]>("/socios"),
      api<TipoMembresia[]>("/tipos-membresia"),
    ]);
    setSocios(lista);
    setTipos(planes.filter((plan) => plan.activa));
  }

  useEffect(() => {
    cargar().catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, []);

  const activos = socios.filter((socio) => socio.estado === "Activo").length;
  const visibles = socios.filter((socio) => {
    const texto = `${socio.nombre} ${socio.apellido} ${socio.dni}`.toLowerCase();
    if (busqueda && !texto.includes(busqueda.trim().toLowerCase())) return false;
    if (filtro === "Al día") return socio.estado === "Activo";
    if (filtro === "Vencidos") return socio.estado === "Vencido";
    if (filtro === "Inactivos") return socio.estado === "Inactivo";
    if (filtro === "En riesgo") return socio.categoria_riesgo === "En riesgo";
    return true;
  });
  const ordenados = [...visibles].sort((a, b) => {
    if (filtro !== "En riesgo") return 0;
    return (b.score ?? -1) - (a.score ?? -1);
  });

  function elegir(item: Filtro) {
    if (item === "Al día") setParams({ estado: "Activo" });
    else if (item === "Vencidos") setParams({ estado: "Vencido" });
    else if (item === "Inactivos") setParams({ estado: "Inactivo" });
    else if (item === "En riesgo") setParams({ segmento: "En riesgo" });
    else setParams({});
  }

  return (
    <MarcoMobile active="socios">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 flex-col items-start gap-1">
          <span className="font-['Outfit'] text-[22px] font-[700] leading-[28px] text-[#0f172a]">Listado de Socios</span>
          <span className="font-['Outfit'] text-[13px] text-[#64748b]">
            {socios.length === 1 ? "1 socio registrado" : `${socios.length} socios registrados`} · {activos} al día
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            setCreando((valor) => !valor);
            setAviso("");
          }}
          className="flex h-10 flex-none items-center whitespace-nowrap bg-[#0a0a0a] px-4 font-['Outfit'] text-[14px] font-[600] text-white"
        >
          Nuevo socio
        </button>
      </div>
      {creando ? (
        <AltaSocio
          compact
          tipos={tipos}
          onPlan={async (nombre, importe) => {
            await api("/tipos-membresia", {
              method: "POST",
              body: JSON.stringify({ nombre, importe_mensual: importe }),
            });
            await cargar();
          }}
          onCrear={async (datos) => {
            await api("/socios", { method: "POST", body: JSON.stringify(datos) });
            setCreando(false);
            setAviso("");
            await cargar();
          }}
          onError={setAviso}
          aviso={aviso}
        />
      ) : null}
      <input
        value={busqueda}
        onChange={(event) => setBusqueda(event.target.value)}
        placeholder="Buscar por nombre o DNI..."
        className="h-11 w-full border border-solid border-[#e2e8f0] bg-white px-3 font-['Outfit'] text-[14px] outline-none"
      />
      <div className="flex w-full flex-wrap gap-2">
        {filtros.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => elegir(item)}
            className={`h-9 shrink-0 px-4 font-['Outfit'] text-[14px] font-[500] ${
              filtro === item ? "bg-[#0a0a0a] text-white" : "border border-solid border-[#e2e8f0] bg-white text-[#475569]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      {error ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span> : null}
      {visibles.length === 0 ? (
        <span className="font-['Outfit'] text-[14px] text-[#64748b]">No hay socios para mostrar.</span>
      ) : (
        ordenados.map((socio) => (
          <Link
            key={socio.id}
            to={`/mobile/socios/${socio.id}`}
            className="flex flex-col gap-1 border border-solid border-[#e2e8f0] bg-white px-4 py-3"
          >
            <div className="flex items-center justify-between gap-3">
              <span className="font-['Outfit'] text-[15px] font-[600] text-[#0f172a]">
                {socio.apellido}, {socio.nombre}
              </span>
              <span className={`font-['Outfit'] text-[12px] font-[600] ${clasePago(socio.estado_cuenta)}`}>
                {pagoDe(socio.estado_cuenta)}
              </span>
            </div>
            <span className="font-['Outfit'] text-[13px] text-[#64748b]">
              {socio.dni} · {socio.tipo_membresia_nombre} · vence {fecha(socio.fecha_vencimiento)}
            </span>
            <span className={`font-['Outfit'] text-[13px] font-[600] ${claseActividad(actividadDe(socio.score)?.etiqueta ?? "")}`}>
              {actividadDe(socio.score)?.etiqueta ?? "Sin actividad"}
            </span>
          </Link>
        ))
      )}
    </MarcoMobile>
  );
}
