import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { actividadDe, api, claseActividad, clasePago, descargar, fecha, leerSesion, pagoDe, type Socio, type TipoMembresia } from "../api";
import DesktopSidebar from "../components/DesktopSidebar";
import { AltaSocio } from "../components/FormulariosSocio";

const filtros = ["Todos", "Al día", "Vencidos", "Inactivos", "En riesgo"] as const;
type Filtro = (typeof filtros)[number];

function filtroDe(params: URLSearchParams): Filtro {
  if (params.get("segmento") === "En riesgo") return "En riesgo";
  if (params.get("estado") === "Inactivo") return "Inactivos";
  if (params.get("estado") === "Vencido") return "Vencidos";
  if (params.get("estado") === "Activo") return "Al día";
  return "Todos";
}

const columnas = {
  nombre: "min-w-[160px] flex-1 mobile:min-w-0",
  dni: "w-24 flex-none max-xl:hidden",
  pago: "w-24 flex-none mobile:w-16",
  actividad: "w-24 flex-none mobile:w-20",
  plan: "w-36 flex-none mobile:hidden",
  vencimiento: "w-28 flex-none mobile:hidden",
};

export default function ListadoDeSocios() {
  const [params, setParams] = useSearchParams();
  const filtro = filtroDe(params);
  const [socios, setSocios] = useState<Socio[]>([]);
  const [tipos, setTipos] = useState<TipoMembresia[]>([]);
  const [busqueda, setBusqueda] = useState("");
  const [porScore, setPorScore] = useState(filtro === "En riesgo");
  const [error, setError] = useState("");
  const [creando, setCreando] = useState(params.get("alta") === "1");
  const [aviso, setAviso] = useState("");
  const admin = leerSesion()?.rol === "administrador";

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

  useEffect(() => {
    setPorScore(filtro === "En riesgo");
  }, [filtro]);

  function elegir(item: Filtro) {
    if (item === "Al día") setParams({ estado: "Activo" });
    else if (item === "Vencidos") setParams({ estado: "Vencido" });
    else if (item === "Inactivos") setParams({ estado: "Inactivo" });
    else if (item === "En riesgo") setParams({ segmento: "En riesgo" });
    else setParams({});
  }

  async function exportar(formato: "csv" | "xlsx") {
    try {
      await descargar(
        `/socios/en-riesgo/export?formato=${formato}`,
        formato === "csv" ? "socios-en-riesgo.csv" : "socios-en-riesgo.xlsx",
      );
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo exportar");
    }
  }

  const visibles = socios.filter((socio) => {
    const texto = `${socio.nombre} ${socio.apellido} ${socio.dni}`.toLowerCase();
    if (busqueda && !texto.includes(busqueda.trim().toLowerCase())) return false;
    if (filtro === "Al día") return socio.estado === "Activo";
    if (filtro === "Vencidos") return socio.estado === "Vencido";
    if (filtro === "Inactivos") return socio.estado === "Inactivo";
    if (filtro === "En riesgo") return socio.categoria_riesgo === "En riesgo";
    return true;
  });
  const ordenados = porScore
    ? [...visibles].sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.apellido.localeCompare(b.apellido))
    : visibles;
  const activos = socios.filter((socio) => socio.estado === "Activo").length;

  return (
    <div className="flex h-full w-full items-stretch bg-[#f4f5f7] mobile:flex-col">
      <DesktopSidebar activeItem="socios" />
      <div className="flex min-w-0 grow flex-col gap-6 overflow-y-auto px-10 py-8 max-xl:px-6 mobile:px-4 mobile:py-6 [&>*]:shrink-0">
        <div className="flex items-end justify-between gap-4 mobile:flex-col mobile:items-start">
          <div className="flex flex-col items-start gap-1">
            <span className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a]">
              Listado de Socios
            </span>
            <span className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#64748b]">
              {socios.length === 1 ? "1 socio registrado" : `${socios.length} socios registrados`} · {activos} al día
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setCreando((valor) => !valor);
              setAviso("");
            }}
            className="flex h-10 items-center gap-2 bg-[#0a0a0a] px-4 font-['Outfit'] text-[14px] font-[600] text-white hover:bg-[#262626]"
          >
            Nuevo Socio
          </button>
        </div>

        {creando ? (
          <AltaSocio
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

        <div className="flex items-center justify-between gap-4 mobile:flex-col mobile:items-stretch">
          <input
            value={busqueda}
            onChange={(event) => setBusqueda(event.target.value)}
            placeholder="Buscar por nombre o DNI..."
            className="h-10 w-80 min-w-0 border border-solid border-[#e2e8f0] bg-white px-3 font-['Outfit'] text-[14px] text-[#0f172a] outline-none mobile:w-full"
          />
          <div className="flex flex-none items-center gap-2 mobile:flex-wrap">
            {filtros.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => elegir(item)}
                className={`flex h-9 flex-none items-center whitespace-nowrap px-4 font-['Outfit'] text-[14px] font-[500] ${
                  filtro === item
                    ? "bg-[#0a0a0a] text-white"
                    : "border border-solid border-[#e2e8f0] bg-white text-[#475569]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        {error ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span> : null}
        {filtro === "En riesgo" && admin ? (
          <div className="flex gap-2">
            <button type="button" onClick={() => exportar("csv")} className="h-9 border border-solid border-[#e2e8f0] bg-white px-3 font-['Outfit'] text-[13px] font-[600]">
              Exportar CSV
            </button>
            <button type="button" onClick={() => exportar("xlsx")} className="h-9 border border-solid border-[#e2e8f0] bg-white px-3 font-['Outfit'] text-[13px] font-[600]">
              Exportar Excel
            </button>
          </div>
        ) : null}

        <div className="overflow-x-auto bg-white">
          <div className="flex w-max min-w-full flex-col items-stretch">
            <div className="flex items-center gap-4 border-b border-solid border-[#e2e8f0] px-5 py-3 mobile:px-4">
              <Cabecera className={columnas.nombre}>Nombre</Cabecera>
              <Cabecera className={columnas.dni}>DNI</Cabecera>
              <Cabecera className={columnas.pago}>Pago</Cabecera>
              <button type="button" onClick={() => setPorScore((valor) => !valor)} className={`flex items-center text-left ${columnas.actividad}`}>
                <Cabecera className="">Actividad</Cabecera>
              </button>
              <Cabecera className={columnas.plan}>Plan</Cabecera>
              <Cabecera className={columnas.vencimiento}>Vencimiento</Cabecera>
            </div>
            {visibles.length === 0 ? (
              <span className="px-5 py-6 font-['Outfit'] text-[14px] text-[#64748b]">
                No hay socios para mostrar.
              </span>
            ) : null}
            {ordenados.map((socio) => (
              <Link
                key={socio.id}
                to={`/socios/${socio.id}`}
                className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] px-5 py-3.5 hover:bg-[#f8fafc] mobile:px-4"
              >
                <span className={`font-['Outfit'] text-[14px] font-[600] text-[#0f172a] ${columnas.nombre}`}>
                  {socio.apellido}, {socio.nombre}
                </span>
                <span className={`font-['Outfit'] text-[14px] text-[#475569] ${columnas.dni}`}>
                  {socio.dni}
                </span>
                <span className={`font-['Outfit'] text-[14px] font-[500] ${columnas.pago} ${clasePago(socio.estado_cuenta)}`}>
                  {pagoDe(socio.estado_cuenta)}
                </span>
                <span className={`font-['Outfit'] text-[14px] font-[500] ${columnas.actividad} ${claseActividad(actividadDe(socio.score)?.etiqueta ?? "")}`}>
                  {actividadDe(socio.score)?.etiqueta ?? "—"}
                </span>
                <span className={`font-['Outfit'] text-[14px] text-[#475569] ${columnas.plan}`}>
                  {socio.tipo_membresia_nombre}
                </span>
                <span className={`font-['Outfit'] text-[14px] text-[#475569] ${columnas.vencimiento}`}>
                  {fecha(socio.fecha_vencimiento)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Cabecera({ children, className }: { children: string; className: string }) {
  return (
    <span
      className={`font-['Outfit'] text-[12px] font-[600] uppercase tracking-wide text-[#64748b] ${className}`}
    >
      {children}
    </span>
  );
}
