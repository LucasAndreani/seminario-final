import { useState, type FormEvent } from "react";
import { hoyIso, pesos, type Socio, type TipoMembresia } from "../api";

const campo =
  "h-10 w-full border border-solid border-[#e2e8f0] bg-white px-3 font-['Outfit'] text-[14px] text-[#0f172a] outline-none";

function dos(compact: boolean) {
  return compact ? "grid-cols-1" : "grid-cols-2 mobile:grid-cols-1";
}

function cuatro(compact: boolean) {
  return compact ? "grid-cols-1" : "grid-cols-4 mobile:grid-cols-1";
}

function mesSiguiente(iso: string) {
  const [anio, mes, dia] = iso.split("-").map(Number);
  const fecha = new Date(anio, mes - 1, dia);
  fecha.setMonth(fecha.getMonth() + 1);
  const m = String(fecha.getMonth() + 1).padStart(2, "0");
  const d = String(fecha.getDate()).padStart(2, "0");
  return `${fecha.getFullYear()}-${m}-${d}`;
}

function faltante(datos: { nombre: string; apellido: string; dni: string }) {
  if (!datos.nombre.trim() || !datos.apellido.trim()) return "Completá el nombre y el apellido";
  if (!datos.dni.trim()) return "Completá el DNI";
  return "";
}

function faltaPago(importe: string, fechaPago: string, desde: string, hasta: string) {
  if (!(Number(importe) > 0)) return "Indicá el importe del pago";
  if (!fechaPago || !desde || !hasta) return "Completá las fechas del pago";
  if (hasta < desde) return "«Cubre hasta» tiene que ser igual o posterior a «Cubre desde»";
  return "";
}

export function AltaSocio({
  compact = false,
  tipos,
  onPlan,
  onCrear,
  onError,
  aviso,
}: {
  compact?: boolean;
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
    if (!planNombre.trim() || !(Number(planImporte) > 0)) return onError("Completá el nombre y el importe del plan");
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
    const falta = faltante({ nombre, apellido, dni }) || (tipoId ? faltaPago(importe, fechaPago, desde, hasta) : "Elegí un plan");
    if (falta) return onError(falta);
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
    <div className={`flex flex-col gap-4 border border-solid border-[#e2e8f0] bg-white ${compact ? "px-5 py-5" : "p-6"}`}>
      {tipos.length === 0 ? (
        <form onSubmit={crearPlan} className="flex flex-col gap-3">
          <span className="font-['Outfit'] text-[16px] font-[600] text-[#0f172a]">
            Primero cargá un plan
          </span>
          <div className={`grid gap-3 ${dos(compact)}`}>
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
          <div className={`grid gap-3 ${dos(compact)}`}>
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
          <div className={`grid gap-3 ${cuatro(compact)}`}>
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

export function EditarSocio({
  compact = false,
  socio,
  onGuardar,
  onError,
}: {
  compact?: boolean;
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
    const falta = faltante({ nombre, apellido, dni });
    if (falta) return onError(falta);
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
    <form onSubmit={guardar} className={`grid gap-3 ${dos(compact)}`}>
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

export function NuevoPago({
  compact = false,
  tipos,
  planId,
  onCrear,
  onError,
}: {
  compact?: boolean;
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
    const falta = tipoId ? faltaPago(importe, fechaPago, desde, hasta) : "Elegí un plan";
    if (falta) return onError(falta);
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
      <div className={`grid gap-3 ${cuatro(compact)}`}>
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
