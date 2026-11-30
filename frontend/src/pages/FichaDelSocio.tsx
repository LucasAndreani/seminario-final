import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { actividadDe, api, claseActividad, fecha, fechaHora, hoyIso, pagoDe, pastillaPago, pesos, textoPago, vigente, type Asistencia, type Pago, type Socio, type TipoMembresia } from "../api";
import DesktopSidebar from "../components/DesktopSidebar";
import SeguimientoSocio from "../components/SeguimientoSocio";

const campo =
  "h-10 w-full border border-solid border-[#e2e8f0] bg-white px-3 font-['Outfit'] text-[14px] text-[#0f172a] outline-none";

export default function FichaDelSocio() {
  const { id } = useParams();
  const [socio, setSocio] = useState<Socio | null>(null);
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [asistencias, setAsistencias] = useState<Asistencia[]>([]);
  const [tipos, setTipos] = useState<TipoMembresia[]>([]);
  const [error, setError] = useState("");
  const [editando, setEditando] = useState(false);
  const [avisoAsistencia, setAvisoAsistencia] = useState("");
  const [avisoEdicion, setAvisoEdicion] = useState("");
  const [avisoPago, setAvisoPago] = useState("");
  const [todas, setTodas] = useState(false);
  const [marcaScore, setMarcaScore] = useState(0);

  async function cargar() {
    const [ficha, historial, planes] = await Promise.all([
      api<Socio>(`/socios/${id}`),
      api<Pago[]>(`/socios/${id}/pagos`),
      api<TipoMembresia[]>("/tipos-membresia"),
    ]);
    setSocio(ficha);
    setPagos(historial);
    setTipos(planes.filter((plan) => plan.activa));
  }

  useEffect(() => {
    cargar().catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, [id]);

  useEffect(() => {
    api<Asistencia[]>(`/socios/${id}/asistencias`)
      .then(setAsistencias)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, [id]);

  if (!socio && !error) {
    return (
      <div className="flex h-full w-full items-start">
        <DesktopSidebar activeItem="socios" />
        <span className="p-8 font-['Outfit'] text-[14px] text-[#64748b]">Cargando ficha...</span>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-start">
      <DesktopSidebar activeItem="socios" />
      <div className="flex flex-1 flex-col self-stretch overflow-auto bg-[#f4f5f7]">
        <div className="flex w-full items-center gap-3 border-b border-solid border-[#e2e8f0] bg-white px-8 py-4">
          <Link to="/socios" className="font-['Outfit'] text-[14px] font-[500] text-[#64748b]">
            Socios
          </Link>
          <span className="font-['Outfit'] text-[14px] text-[#94a3b8]">/</span>
          <span className="font-['Outfit'] text-[14px] font-[600] text-[#1e293b]">
            {socio ? `${socio.nombre} ${socio.apellido}` : "Ficha"}
          </span>
        </div>
        {error || !socio ? (
          <span className="p-8 font-['Outfit'] text-[14px] text-[#b91c1c]">{error || "El socio no existe"}</span>
        ) : (
          <div className="flex w-full flex-col gap-6 px-8 py-8 mobile:px-4">
            <div className="flex items-center justify-between gap-4 mobile:flex-col mobile:items-start">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#0a0a0a]">
                  <span className="font-['Outfit'] text-[20px] font-[700] text-white">
                    {socio.nombre[0]}
                    {socio.apellido[0]}
                  </span>
                </div>
                <div className="flex flex-col gap-1">
                  <div className="flex items-center gap-3">
                    <span className="font-['Outfit'] text-[24px] font-[700] text-[#1e293b]">
                      {socio.nombre} {socio.apellido}
                    </span>
                    <span
                      className={`rounded-full px-3 py-0.5 font-['Outfit'] text-[12px] font-[600] ${pastillaPago(socio.estado_cuenta)}`}
                    >
                      {pagoDe(socio.estado_cuenta)}
                    </span>
                  </div>
                  <span className="font-['Outfit'] text-[14px] text-[#64748b]">
                    Socio desde {fecha(socio.fecha_alta)} · {socio.tipo_membresia_nombre}
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mobile:grid-cols-1">
              <Tarjeta titulo="Datos de contacto">
                <Dato etiqueta="DNI" valor={socio.dni} />
                <Dato etiqueta="Teléfono" valor={socio.telefono ?? "—"} />
                <Dato etiqueta="Email" valor={socio.email ?? "—"} />
              </Tarjeta>
              <Tarjeta titulo="Membresía">
                <Dato etiqueta="Vencimiento" valor={fecha(socio.fecha_vencimiento)} />
                <Dato
                  etiqueta="Situación"
                  valor={vigente(socio.fecha_vencimiento) ? "Vigente" : "Vencida"}
                  valorClase={vigente(socio.fecha_vencimiento) ? "text-[#15803d]" : "text-[#dc2626]"}
                />
              </Tarjeta>
            </div>

            <Tarjeta titulo="Editar socio">
              {editando ? (
                <EditarSocio
                  socio={socio}
                  onGuardar={async (datos) => {
                    setAvisoEdicion("");
                    await api(`/socios/${socio.id}`, { method: "PATCH", body: JSON.stringify(datos) });
                    setEditando(false);
                    setMarcaScore((valor) => valor + 1);
                    await cargar();
                  }}
                  onError={setAvisoEdicion}
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setEditando(true)}
                  className="h-10 w-fit border border-solid border-[#0a0a0a] px-4 font-['Outfit'] text-[14px] font-[600]"
                >
                  Modificar datos
                </button>
              )}
              {avisoEdicion ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{avisoEdicion}</span> : null}
            </Tarjeta>

            <Tarjeta titulo="Pagos">
              <NuevoPago
                tipos={tipos}
                planId={socio.tipo_membresia_id}
                onCrear={async (datos) => {
                  setAvisoPago("");
                  await api(`/socios/${socio.id}/pagos`, { method: "POST", body: JSON.stringify(datos) });
                  setMarcaScore((valor) => valor + 1);
                  await cargar();
                }}
                onError={setAvisoPago}
              />
              {avisoPago ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{avisoPago}</span> : null}
              {pagos.length === 0 ? (
                <span className="font-['Outfit'] text-[14px] text-[#64748b]">Todavía no hay pagos.</span>
              ) : (
                pagos.slice(0, 3).map((pago) => (
                  <div key={pago.id} className="flex items-center justify-between gap-4 border-t border-solid border-[#f1f5f9] py-3">
                    <span className="font-['Outfit'] text-[14px] text-[#475569]">{textoPago(pago)}</span>
                    <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{pesos(pago.importe)}</span>
                  </div>
                ))
              )}
              <Link
                to={`/socios/${socio.id}/pagos`}
                className="flex h-10 w-fit items-center border border-solid border-[#0a0a0a] px-4 font-['Outfit'] text-[14px] font-[600]"
              >
                Historial de pagos
              </Link>
            </Tarjeta>

            <div className="grid grid-cols-2 gap-6 mobile:grid-cols-1">
              <Tarjeta titulo="Score">
                <div className="flex items-center justify-between gap-4">
                  <Dato etiqueta="Valor" valor={socio.score === null ? "—" : `${socio.score}/10`} />
                  {actividadDe(socio.score)?.detalle ? (
                    <span className="max-w-xs text-right font-['Outfit'] text-[14px] text-[#475569]">
                      {actividadDe(socio.score)?.detalle}
                    </span>
                  ) : null}
                </div>
                <Dato
                  etiqueta="Actividad"
                  valor={actividadDe(socio.score)?.etiqueta ?? "—"}
                  valorClase={claseActividad(actividadDe(socio.score)?.etiqueta ?? "")}
                />
                <Dato etiqueta="Último ingreso" valor={fechaHora(socio.ultima_asistencia)} />
                <SeguimientoSocio
                  key={marcaScore}
                  socioId={socio.id}
                  mostrarFrecuencia={actividadDe(socio.score)?.etiqueta !== "Inactivo"}
                />
              </Tarjeta>
              <Tarjeta titulo="Asistencias">
                <button
                  type="button"
                  onClick={async () => {
                    setAvisoAsistencia("");
                    try {
                      await api("/asistencias", { method: "POST", body: JSON.stringify({ socio_id: socio.id }) });
                      const ingresos = await api<Asistencia[]>(`/socios/${socio.id}/asistencias`);
                      setAsistencias(ingresos);
                      setMarcaScore((valor) => valor + 1);
                      await cargar();
                    } catch (caught) {
                      setAvisoAsistencia(caught instanceof Error ? caught.message : "No se pudo registrar la asistencia");
                    }
                  }}
                  className="h-10 w-fit bg-[#0a0a0a] px-4 font-['Outfit'] text-[14px] font-[600] text-white"
                >
                  Registrar asistencia
                </button>
                {avisoAsistencia ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{avisoAsistencia}</span> : null}
                {asistencias.length === 0 ? (
                  <span className="font-['Outfit'] text-[14px] text-[#64748b]">Todavía no hay ingresos.</span>
                ) : (
                  (todas ? asistencias : asistencias.slice(0, 10)).map((ingreso) => (
                    <span key={ingreso.id} className="font-['Outfit'] text-[14px] text-[#475569]">
                      {fecha(ingreso.fecha)} {ingreso.hora}
                    </span>
                  ))
                )}
                {asistencias.length > 10 ? (
                  <button
                    type="button"
                    onClick={() => setTodas((valor) => !valor)}
                    className="h-10 w-fit border border-solid border-[#0a0a0a] px-4 font-['Outfit'] text-[14px] font-[600]"
                  >
                    {todas ? "Ver las últimas 10" : `Ver las ${asistencias.length} asistencias`}
                  </button>
                ) : null}
              </Tarjeta>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function Tarjeta({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-4 border border-solid border-[#e2e8f0] bg-white px-6 py-6">
      <span className="font-['Outfit'] text-[16px] font-[600] text-[#1e293b]">{titulo}</span>
      {children}
    </div>
  );
}

function Dato({ etiqueta, valor, valorClase = "text-[#1e293b]" }: { etiqueta: string; valor: string; valorClase?: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-['Outfit'] text-[12px] font-[500] uppercase text-[#94a3b8]">{etiqueta}</span>
      <span className={`font-['Outfit'] text-[14px] font-[600] ${valorClase}`}>{valor}</span>
    </div>
  );
}

function EditarSocio({
  socio,
  onGuardar,
  onError,
}: {
  socio: Socio;
  onGuardar: (datos: Record<string, string | number>) => Promise<void>;
  onError: (mensaje: string) => void;
}) {
  const [nombre, setNombre] = useState(socio.nombre);
  const [apellido, setApellido] = useState(socio.apellido);
  const [dni, setDni] = useState(socio.dni);
  const [telefono, setTelefono] = useState(socio.telefono ?? "");
  const [email, setEmail] = useState(socio.email ?? "");

  async function guardar(event: FormEvent) {
    event.preventDefault();
    try {
      await onGuardar({
        nombre,
        apellido,
        dni,
        telefono,
        email,
      });
    } catch (caught) {
      onError(caught instanceof Error ? caught.message : "No se pudo guardar");
    }
  }

  return (
    <form onSubmit={guardar} className="grid grid-cols-2 gap-3 mobile:grid-cols-1">
      <input value={nombre} onChange={(event) => setNombre(event.target.value)} className={campo} />
      <input value={apellido} onChange={(event) => setApellido(event.target.value)} className={campo} />
      <input value={dni} onChange={(event) => setDni(event.target.value)} className={campo} />
      <input value={telefono} onChange={(event) => setTelefono(event.target.value)} placeholder="Teléfono" className={campo} />
      <input value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Email" className={campo} />
      <button type="submit" className="h-10 bg-[#0a0a0a] font-['Outfit'] text-[14px] font-[600] text-white">
        Guardar cambios
      </button>
    </form>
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

function NuevoPago({
  tipos,
  planId,
  onCrear,
  onError,
}: {
  tipos: TipoMembresia[];
  planId: number;
  onCrear: (datos: Record<string, string | number>) => Promise<void>;
  onError: (mensaje: string) => void;
}) {
  const hoy = hoyIso();
  const inicial = tipos.find((tipo) => tipo.id === planId) ?? tipos[0];
  const [tipoId, setTipoId] = useState(inicial ? String(inicial.id) : "");
  const [importe, setImporte] = useState(inicial ? String(Number(inicial.importe_mensual)) : "");
  const [fechaPago, setFechaPago] = useState(hoy);
  const [desde, setDesde] = useState(hoy);
  const [hasta, setHasta] = useState(inicial?.por_clase ? hoy : mesSiguiente(hoy));

  function elegir(id: string) {
    setTipoId(id);
    const plan = tipos.find((tipo) => String(tipo.id) === id);
    if (!plan) return;
    setImporte(String(Number(plan.importe_mensual)));
    setHasta(plan.por_clase ? desde : mesSiguiente(desde));
  }

  async function crear(event: FormEvent) {
    event.preventDefault();
    try {
      await onCrear({
        tipo_membresia_id: Number(tipoId),
        importe,
        fecha_pago: fechaPago,
        periodo_desde: desde,
        periodo_hasta: hasta,
      });
    } catch (caught) {
      onError(caught instanceof Error ? caught.message : "No se pudo registrar el pago");
    }
  }

  const plan = tipos.find((tipo) => String(tipo.id) === tipoId);

  return (
    <form onSubmit={crear} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1">
        <span className="font-['Outfit'] text-[12px] font-[600] uppercase text-[#94a3b8]">Plan</span>
        <select value={tipoId} onChange={(event) => elegir(event.target.value)} className={campo}>
          {tipos.map((tipo) => (
            <option key={tipo.id} value={tipo.id}>
              {tipo.nombre} · {pesos(tipo.importe_mensual)}
            </option>
          ))}
        </select>
      </label>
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
        Registrar pago
      </button>
    </form>
  );
}
