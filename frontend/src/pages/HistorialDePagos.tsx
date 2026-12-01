import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api, fecha, pesos, type Pago, type Socio } from "../api";
import DesktopSidebar from "../components/DesktopSidebar";
import MarcoMobile from "../components/MarcoMobile";

function Tabla({ pagos, compact = false }: { pagos: Pago[] | null; compact?: boolean }) {
  if (!pagos) return <span className="font-['Outfit'] text-[14px] text-[#64748b]">Cargando pagos...</span>;
  if (pagos.length === 0) return <span className="font-['Outfit'] text-[14px] text-[#64748b]">Todavía no hay pagos.</span>;
  return (
    <div className="flex w-full flex-col bg-white">
      <div className={`items-center gap-4 border-b border-solid border-[#e2e8f0] px-5 py-3 ${compact ? "hidden" : "flex mobile:hidden"}`}>
        <Cabecera className="w-32 flex-none">Fecha</Cabecera>
        <Cabecera className="min-w-0 flex-1">Plan</Cabecera>
        <Cabecera className="w-32 flex-none">Importe</Cabecera>
        <Cabecera className="w-32 flex-none">Cubre desde</Cabecera>
        <Cabecera className="w-32 flex-none">Cubre hasta</Cabecera>
      </div>
      {pagos.map((pago) => (
        <div key={pago.id} className="flex flex-col border-b border-solid border-[#f1f5f9] px-5 py-4">
          <div className={`items-center gap-4 ${compact ? "hidden" : "flex mobile:hidden"}`}>
            <span className="w-32 flex-none font-['Outfit'] text-[14px] text-[#475569]">{fecha(pago.fecha_pago)}</span>
            <span className="min-w-0 flex-1 font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{pago.plan ?? "—"}</span>
            <span className="w-32 flex-none font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{pesos(pago.importe)}</span>
            <span className="w-32 flex-none font-['Outfit'] text-[14px] text-[#475569]">{fecha(pago.periodo_desde)}</span>
            <span className="w-32 flex-none font-['Outfit'] text-[14px] text-[#475569]">{fecha(pago.periodo_hasta)}</span>
          </div>
          <div className={`flex-col gap-1 ${compact ? "flex" : "hidden mobile:flex"}`}>
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{pago.plan ?? "—"}</span>
              <span className="flex-none font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{pesos(pago.importe)}</span>
            </div>
            <span className="font-['Outfit'] text-[13px] text-[#475569]">Pagado el {fecha(pago.fecha_pago)}</span>
            <span className="font-['Outfit'] text-[13px] text-[#475569]">
              {pago.periodo_desde === pago.periodo_hasta
                ? `Cubre el ${fecha(pago.periodo_desde)}`
                : `Cubre del ${fecha(pago.periodo_desde)} al ${fecha(pago.periodo_hasta)}`}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

function Cabecera({ children, className }: { children: string; className: string }) {
  return <span className={`font-['Outfit'] text-[12px] font-[600] uppercase tracking-wide text-[#64748b] ${className}`}>{children}</span>;
}

export default function HistorialDePagos() {
  const { id } = useParams();
  const [socio, setSocio] = useState<Socio | null>(null);
  const [pagos, setPagos] = useState<Pago[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all([api<Socio>(`/socios/${id}`), api<Pago[]>(`/socios/${id}/pagos`)])
      .then(([ficha, historial]) => {
        setSocio(ficha);
        setPagos(historial);
      })
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, [id]);

  return (
    <div className="flex h-full w-full items-start bg-[#f4f5f7]">
      <DesktopSidebar activeItem="socios" />
      <div className="flex grow flex-col self-stretch overflow-y-auto">
        <div className="flex w-full items-center gap-3 border-b border-solid border-[#e2e8f0] bg-white px-8 py-4">
          <Link to="/socios" className="font-['Outfit'] text-[14px] font-[500] text-[#64748b]">
            Socios
          </Link>
          <span className="font-['Outfit'] text-[14px] text-[#94a3b8]">/</span>
          <Link to={`/socios/${id}`} className="font-['Outfit'] text-[14px] font-[500] text-[#64748b]">
            {socio ? `${socio.nombre} ${socio.apellido}` : "Ficha"}
          </Link>
          <span className="font-['Outfit'] text-[14px] text-[#94a3b8]">/</span>
          <span className="font-['Outfit'] text-[14px] font-[600] text-[#1e293b]">Historial de pagos</span>
        </div>
        <div className="flex flex-col gap-6 px-8 py-8 mobile:px-4 mobile:py-6">
          {error ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span> : <Tabla pagos={pagos} />}
        </div>
      </div>
    </div>
  );
}

export function HistorialDePagosMobile() {
  const { id } = useParams();
  const [pagos, setPagos] = useState<Pago[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Pago[]>(`/socios/${id}/pagos`)
      .then(setPagos)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, [id]);

  return (
    <MarcoMobile active="socios">
      <Link to={`/mobile/socios/${id}`} className="font-['Outfit'] text-[13px] font-[500] text-[#64748b]">
        ← Ficha
      </Link>
      <span className="font-['Outfit'] text-[22px] font-[700] text-[#0f172a]">Historial de pagos</span>
      {error ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span> : <Tabla pagos={pagos} compact />}
    </MarcoMobile>
  );
}
