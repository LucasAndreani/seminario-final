import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { api, fecha, fechaHora, pesos, textoAsistencia, type Asistencia, type Pago, type Socio, type TipoMembresia } from "../api";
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
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");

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
    const query = new URLSearchParams();
    if (desde) query.set("desde", desde);
    if (hasta) query.set("hasta", hasta);
    const suffix = query.toString() ? `?${query}` : "";
    api<Asistencia[]>(`/socios/${id}/asistencias${suffix}`)
      .then(setAsistencias)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, [id, desde, hasta]);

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
                      className={`rounded-full px-3 py-0.5 font-['Outfit'] text-[12px] font-[600] ${
                        socio.estado === "Activo" ? "bg-[#dcfce7] text-[#15803d]" : "bg-[#f1f5f9] text-[#64748b]"
                      }`}
                    >
                      {socio.estado}
                    </span>
                  </div>
                  <span className="font-['Outfit'] text-[14px] text-[#64748b]">
                    Socio desde {fecha(socio.fecha_alta)} · {socio.tipo_membresia_nombre}
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-['Outfit'] text-[12px] font-[500] uppercase text-[#94a3b8]">Cuenta</span>
                <span
                  className={`font-['Outfit'] text-[14px] font-[600] ${
                    socio.estado_cuenta === "Al día" ? "text-[#15803d]" : "text-[#b45309]"
                  }`}
                >
                  {socio.estado_cuenta}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6 mobile:grid-cols-1">
              <Tarjeta titulo="Datos de contacto">
                <Dato etiqueta="DNI" valor={socio.dni} />
                <Dato etiqueta="Teléfono" valor={socio.telefono ?? "—"} />
                <Dato etiqueta="Email" valor={socio.email ?? "—"} />
              </Tarjeta>
              <Tarjeta titulo="Membresía">
                <Dato etiqueta="Plan" valor={socio.tipo_membresia_nombre} />
                <Dato etiqueta="Cuota" valor={pesos(socio.importe_mensual)} />
                <Dato etiqueta="Vencimiento" valor={fecha(socio.fecha_vencimiento)} />
              </Tarjeta>
            </div>

            <Tarjeta titulo="Editar socio">
              {editando ? (
                <EditarSocio
                  socio={socio}
                  tipos={tipos}
                  onGuardar={async (datos) => {
                    await api(`/socios/${socio.id}`, { method: "PATCH", body: JSON.stringify(datos) });
                    setEditando(false);
                    await cargar();
                  }}
                  onError={setError}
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
            </Tarjeta>

            <Tarjeta titulo="Pagos">
              <NuevoPago
                onCrear={async (datos) => {
                  await api(`/socios/${socio.id}/pagos`, { method: "POST", body: JSON.stringify(datos) });
                  await cargar();
                }}
                onError={setError}
              />
              {pagos.length === 0 ? (
                <span className="font-['Outfit'] text-[14px] text-[#64748b]">Todavía no hay pagos.</span>
              ) : (
                pagos.map((pago) => (
                  <div key={pago.id} className="flex items-center justify-between gap-4 border-t border-solid border-[#f1f5f9] py-3">
                    <span className="font-['Outfit'] text-[14px] text-[#475569]">
                      {fecha(pago.fecha_pago)} · {fecha(pago.periodo_desde)} a {fecha(pago.periodo_hasta)}
                    </span>
                    <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{pesos(pago.importe)}</span>
                  </div>
                ))
              )}
            </Tarjeta>

            <div className="grid grid-cols-2 gap-6 mobile:grid-cols-1">
              <Tarjeta titulo="Score">
                <Dato etiqueta="Valor" valor={socio.score === null ? "—" : `${socio.score}/10`} />
                <Dato etiqueta="Segmento" valor={socio.categoria_riesgo ?? "—"} />
                <Dato etiqueta="Tendencia" valor={socio.tendencia ?? "—"} />
                <Dato etiqueta="Asistencia" valor={textoAsistencia(socio.dias_sin_asistir, socio.ultima_asistencia)} />
                <Dato etiqueta="Último ingreso" valor={fechaHora(socio.ultima_asistencia)} />
                <SeguimientoSocio socioId={socio.id} />
              </Tarjeta>
              <Tarjeta titulo="Asistencias">
                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1">
                    <span className="font-['Outfit'] text-[12px] font-[600] uppercase text-[#94a3b8]">Desde</span>
                    <input type="date" value={desde} onChange={(event) => setDesde(event.target.value)} className={campo} />
                  </label>
                  <label className="flex flex-col gap-1">
                    <span className="font-['Outfit'] text-[12px] font-[600] uppercase text-[#94a3b8]">Hasta</span>
                    <input type="date" value={hasta} onChange={(event) => setHasta(event.target.value)} className={campo} />
                  </label>
                </div>
                {asistencias.length === 0 ? (
                  <span className="font-['Outfit'] text-[14px] text-[#64748b]">Todavía no hay ingresos.</span>
                ) : (
                  asistencias.map((ingreso) => (
                    <div key={ingreso.id} className="flex items-center justify-between gap-4 py-2">
                      <span className="font-['Outfit'] text-[14px] text-[#475569]">
                        {fecha(ingreso.fecha)} {ingreso.hora}
                      </span>
                      <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{ingreso.area}</span>
                    </div>
                  ))
                )}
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

function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="flex flex-col gap-1">
      <span className="font-['Outfit'] text-[12px] font-[500] uppercase text-[#94a3b8]">{etiqueta}</span>
      <span className="font-['Outfit'] text-[14px] font-[600] text-[#1e293b]">{valor}</span>
    </div>
  );
}

function EditarSocio({
  socio,
  tipos,
  onGuardar,
  onError,
}: {
  socio: Socio;
  tipos: TipoMembresia[];
  onGuardar: (datos: Record<string, string | number>) => Promise<void>;
  onError: (mensaje: string) => void;
}) {
  const [nombre, setNombre] = useState(socio.nombre);
  const [apellido, setApellido] = useState(socio.apellido);
  const [dni, setDni] = useState(socio.dni);
  const [telefono, setTelefono] = useState(socio.telefono ?? "");
  const [email, setEmail] = useState(socio.email ?? "");
  const [tipoId, setTipoId] = useState(String(socio.tipo_membresia_id));
  const [estado, setEstado] = useState(socio.estado);

  async function guardar(event: FormEvent) {
    event.preventDefault();
    try {
      await onGuardar({
        nombre,
        apellido,
        dni,
        telefono,
        email,
        tipo_membresia_id: Number(tipoId),
        estado,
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
      <select value={tipoId} onChange={(event) => setTipoId(event.target.value)} className={campo}>
        {tipos.map((tipo) => (
          <option key={tipo.id} value={tipo.id}>
            {tipo.nombre}
          </option>
        ))}
      </select>
      <select value={estado} onChange={(event) => setEstado(event.target.value)} className={campo}>
        <option value="Activo">Activo</option>
        <option value="Inactivo">Inactivo</option>
      </select>
      <button type="submit" className="h-10 bg-[#0a0a0a] font-['Outfit'] text-[14px] font-[600] text-white">
        Guardar cambios
      </button>
    </form>
  );
}

function NuevoPago({
  onCrear,
  onError,
}: {
  onCrear: (datos: Record<string, string>) => Promise<void>;
  onError: (mensaje: string) => void;
}) {
  const hoy = new Date().toISOString().slice(0, 10);
  const [importe, setImporte] = useState("");
  const [fechaPago, setFechaPago] = useState(hoy);
  const [desde, setDesde] = useState(hoy);
  const [hasta, setHasta] = useState(hoy);

  async function crear(event: FormEvent) {
    event.preventDefault();
    try {
      await onCrear({
        importe,
        fecha_pago: fechaPago,
        periodo_desde: desde,
        periodo_hasta: hasta,
      });
      setImporte("");
    } catch (caught) {
      onError(caught instanceof Error ? caught.message : "No se pudo registrar el pago");
    }
  }

  return (
    <form onSubmit={crear} className="grid grid-cols-4 gap-3 mobile:grid-cols-1">
      <input value={importe} onChange={(event) => setImporte(event.target.value)} placeholder="Importe" className={campo} />
      <input type="date" value={fechaPago} onChange={(event) => setFechaPago(event.target.value)} className={campo} />
      <input type="date" value={desde} onChange={(event) => setDesde(event.target.value)} className={campo} />
      <input type="date" value={hasta} onChange={(event) => setHasta(event.target.value)} className={campo} />
      <button type="submit" className="h-10 bg-[#0a0a0a] font-['Outfit'] text-[14px] font-[600] text-white">
        Registrar pago
      </button>
    </form>
  );
}
