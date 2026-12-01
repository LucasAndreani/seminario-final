import { useEffect, useState, type FormEvent } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { actividadDe, api, claseActividad, clasePago, descargar, fecha, hoyIso, leerSesion, pagoDe, pesos, type Socio, type TipoMembresia } from "../api";
import DesktopSidebar from "../components/DesktopSidebar";

const filtros = ["Todos", "Al día", "Vencidos", "Inactivos", "En riesgo"] as const;
type Filtro = (typeof filtros)[number];

function filtroDe(params: URLSearchParams): Filtro {
  if (params.get("segmento") === "En riesgo") return "En riesgo";
  if (params.get("estado") === "Inactivo") return "Inactivos";
  if (params.get("estado") === "Vencido") return "Vencidos";
  if (params.get("estado") === "Activo") return "Al día";
  return "Todos";
}

const campo =
  "h-10 w-full border border-solid border-[#e2e8f0] bg-white px-3 font-['Outfit'] text-[14px] text-[#0f172a] outline-none";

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
  const [creando, setCreando] = useState(false);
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

function mesSiguiente(iso: string) {
  const [anio, mes, dia] = iso.split("-").map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  fecha.setMonth(fecha.getMonth() + 1);
  const m = String(fecha.getMonth() + 1).padStart(2, "0");
  const d = String(fecha.getDate()).padStart(2, "0");
  return `${fecha.getFullYear()}-${m}-${d}`;
}

function AltaSocio({
  tipos,
  onPlan,
  onCrear,
  onError,
  aviso,
}: {
  tipos: TipoMembresia[];
  onPlan: (nombre: string, importe: string) => Promise<void>;
  onCrear: (datos: Record<string, string | number>) => Promise<void>;
  onError: (mensaje: string) => void;
  aviso: string;
}) {
  const [planNombre, setPlanNombre] = useState("");
  const [planImporte, setPlanImporte] = useState("");
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [dni, setDni] = useState("");
  const [telefono, setTelefono] = useState("");
  const [email, setEmail] = useState("");
  const [tipoId, setTipoId] = useState("");
  const hoy = hoyIso();
  const [importe, setImporte] = useState("");
  const [fechaPago, setFechaPago] = useState(hoy);
  const [desde, setDesde] = useState(hoy);
  const [hasta, setHasta] = useState(mesSiguiente(hoy));

  function elegirPlan(id: string) {
    setTipoId(id);
    const plan = tipos.find((tipo) => String(tipo.id) === id);
    setImporte(plan ? String(Number(plan.importe_mensual)) : "");
    if (plan?.por_clase) setHasta(desde);
    else if (plan) setHasta(mesSiguiente(desde));
  }

  async function crearPlan(event: FormEvent) {
    event.preventDefault();
    try {
      await onPlan(planNombre, planImporte);
      setPlanNombre("");
      setPlanImporte("");
    } catch (caught) {
      onError(caught instanceof Error ? caught.message : "No se pudo crear el plan");
    }
  }

  async function crearSocio(event: FormEvent) {
    event.preventDefault();
    try {
      await onCrear({
        nombre,
        apellido,
        dni,
        telefono,
        email,
        tipo_membresia_id: Number(tipoId),
        importe,
        fecha_pago: fechaPago,
        periodo_desde: desde,
        periodo_hasta: hasta,
      });
    } catch (caught) {
      onError(caught instanceof Error ? caught.message : "No se pudo crear el socio");
    }
  }

  return (
    <div className="flex flex-col gap-4 border border-solid border-[#e2e8f0] bg-white p-6">
      {tipos.length === 0 ? (
        <form onSubmit={crearPlan} className="flex flex-col gap-3">
          <span className="font-['Outfit'] text-[16px] font-[600] text-[#0f172a]">
            Primero cargá un plan
          </span>
          <div className="grid grid-cols-2 gap-3 mobile:grid-cols-1">
            <input value={planNombre} onChange={(event) => setPlanNombre(event.target.value)} placeholder="Nombre del plan" className={campo} />
            <input value={planImporte} onChange={(event) => setPlanImporte(event.target.value)} placeholder="Importe mensual" className={campo} />
          </div>
          <button type="submit" className="h-10 w-fit bg-[#0a0a0a] px-4 font-['Outfit'] text-[14px] font-[600] text-white">
            Guardar plan
          </button>
        </form>
      ) : (
        <form onSubmit={crearSocio} className="flex flex-col gap-3">
          <span className="font-['Outfit'] text-[16px] font-[600] text-[#0f172a]">Nuevo socio</span>
          <div className="grid grid-cols-2 gap-3 mobile:grid-cols-1">
            <input value={nombre} onChange={(event) => setNombre(event.target.value)} placeholder="Nombre" className={campo} />
            <input value={apellido} onChange={(event) => setApellido(event.target.value)} placeholder="Apellido" className={campo} />
            <input value={dni} onChange={(event) => setDni(event.target.value)} placeholder="DNI" className={campo} />
            <input value={telefono} onChange={(event) => setTelefono(event.target.value)} placeholder="Teléfono" className={campo} />
            <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" className={campo} />
            <select value={tipoId} onChange={(event) => elegirPlan(event.target.value)} className={campo}>
              <option value="">Plan</option>
              {tipos.map((tipo) => (
                <option key={tipo.id} value={tipo.id}>
                  {tipo.nombre} · {pesos(tipo.importe_mensual)}
                </option>
              ))}
            </select>
          </div>
          <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">Primer pago</span>
          <div className="grid grid-cols-4 gap-3 mobile:grid-cols-1">
            <label className="flex flex-col gap-1">
              <span className="font-['Outfit'] text-[12px] font-[600] uppercase text-[#94a3b8]">Importe</span>
              <input value={importe} onChange={(event) => setImporte(event.target.value)} className={campo} />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-['Outfit'] text-[12px] font-[600] uppercase text-[#94a3b8]">Fecha del pago</span>
              <input type="date" value={fechaPago} onChange={(event) => setFechaPago(event.target.value)} className={campo} />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-['Outfit'] text-[12px] font-[600] uppercase text-[#94a3b8]">Cubre desde</span>
              <input
                type="date"
                value={desde}
                onChange={(event) => {
                  setDesde(event.target.value);
                  const plan = tipos.find((tipo) => String(tipo.id) === tipoId);
                  if (plan?.por_clase) setHasta(event.target.value);
                }}
                className={campo}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-['Outfit'] text-[12px] font-[600] uppercase text-[#94a3b8]">Cubre hasta</span>
              <input type="date" value={hasta} onChange={(event) => setHasta(event.target.value)} className={campo} />
            </label>
          </div>
          <button type="submit" className="h-10 w-fit bg-[#0a0a0a] px-4 font-['Outfit'] text-[14px] font-[600] text-white">
            Guardar socio
          </button>
        </form>
      )}
      {aviso ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{aviso}</span> : null}
    </div>
  );
}
