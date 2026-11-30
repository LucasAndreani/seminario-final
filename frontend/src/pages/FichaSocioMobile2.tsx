import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { api, fecha, pesos, textoAsistencia, type Asistencia, type Pago, type Socio } from "../api";
import MarcoMobile from "../components/MarcoMobile";
import SeguimientoSocio from "../components/SeguimientoSocio";

export default function FichaSocioMobile2() {
  const { id } = useParams();
  const [socio, setSocio] = useState<Socio | null>(null);
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [asistencias, setAsistencias] = useState<Asistencia[]>([]);
  const [error, setError] = useState("");
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");

  useEffect(() => {
    Promise.all([api<Socio>(`/socios/${id}`), api<Pago[]>(`/socios/${id}/pagos`)])
      .then(([ficha, historial]) => {
        setSocio(ficha);
        setPagos(historial);
      })
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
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

  return (
    <MarcoMobile active="socios">
      <Link to="/mobile/socios" className="font-['Outfit'] text-[13px] font-[500] text-[#64748b]">
        ← Socios
      </Link>
      {error ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span> : null}
      {!socio && !error ? <span className="font-['Outfit'] text-[14px] text-[#64748b]">Cargando ficha...</span> : null}
      {socio ? (
        <>
          <div className="flex flex-col gap-1 border border-solid border-[#e2e8f0] bg-white px-5 py-5">
            <span className="font-['Outfit'] text-[20px] font-[700] text-[#0f172a]">
              {socio.nombre} {socio.apellido}
            </span>
            <span className="font-['Outfit'] text-[13px] text-[#64748b]">
              {socio.estado} · socio desde {fecha(socio.fecha_alta)}
            </span>
            <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">
              {socio.categoria_riesgo ?? "Sin score"}
              {socio.score !== null ? ` · ${socio.score}/10` : ""}
              {socio.tendencia ? ` · ${socio.tendencia}` : ""}
            </span>
          </div>
          <Bloque titulo="Contacto">
            <Linea etiqueta="DNI" valor={socio.dni} />
            <Linea etiqueta="Teléfono" valor={socio.telefono ?? "—"} />
            <Linea etiqueta="Email" valor={socio.email ?? "—"} />
          </Bloque>
          <Bloque titulo="Membresía">
            <Linea etiqueta="Plan" valor={socio.tipo_membresia_nombre} />
            <Linea etiqueta="Cuota" valor={pesos(socio.importe_mensual)} />
            <Linea etiqueta="Vencimiento" valor={fecha(socio.fecha_vencimiento)} />
            <Linea etiqueta="Cuenta" valor={socio.estado_cuenta} />
          </Bloque>
          <Bloque titulo="Asistencia">
            <Linea etiqueta="Último ingreso" valor={textoAsistencia(socio.dias_sin_asistir, socio.ultima_asistencia)} />
            <div className="grid grid-cols-2 gap-2">
              <label className="flex flex-col gap-1">
                <span className="font-['Outfit'] text-[11px] uppercase text-[#94a3b8]">Desde</span>
                <input type="date" value={desde} onChange={(event) => setDesde(event.target.value)} className="h-10 border border-solid border-[#e2e8f0] px-2 font-['Outfit'] text-[13px]" />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-['Outfit'] text-[11px] uppercase text-[#94a3b8]">Hasta</span>
                <input type="date" value={hasta} onChange={(event) => setHasta(event.target.value)} className="h-10 border border-solid border-[#e2e8f0] px-2 font-['Outfit'] text-[13px]" />
              </label>
            </div>
            {asistencias.length === 0 ? (
              <span className="font-['Outfit'] text-[13px] text-[#64748b]">Todavía no hay ingresos.</span>
            ) : (
              asistencias.map((ingreso) => (
                <span key={ingreso.id} className="font-['Outfit'] text-[13px] text-[#334155]">
                  {fecha(ingreso.fecha)} {ingreso.hora} · {ingreso.area}
                </span>
              ))
            )}
          </Bloque>
          <Bloque titulo="Pagos">
            {pagos.length === 0 ? (
              <span className="font-['Outfit'] text-[13px] text-[#64748b]">Todavía no hay pagos.</span>
            ) : (
              pagos.map((pago) => (
                <div key={pago.id} className="flex items-center justify-between gap-3">
                  <span className="font-['Outfit'] text-[13px] text-[#475569]">
                    {fecha(pago.fecha_pago)} · {fecha(pago.periodo_desde)} a {fecha(pago.periodo_hasta)}
                  </span>
                  <span className="font-['Outfit'] text-[13px] font-[600] text-[#0f172a]">{pesos(pago.importe)}</span>
                </div>
              ))
            )}
          </Bloque>
          <Bloque titulo="Score">
            <SeguimientoSocio socioId={socio.id} />
          </Bloque>
        </>
      ) : null}
    </MarcoMobile>
  );
}

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border border-solid border-[#e2e8f0] bg-white px-5 py-4">
      <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{titulo}</span>
      {children}
    </div>
  );
}

function Linea({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-['Outfit'] text-[12px] uppercase text-[#94a3b8]">{etiqueta}</span>
      <span className="font-['Outfit'] text-[14px] font-[600] text-[#1e293b]">{valor}</span>
    </div>
  );
}
