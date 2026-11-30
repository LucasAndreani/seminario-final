import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, fecha, pesos, type Vencimiento } from "../api";
import DesktopSidebar from "../components/DesktopSidebar";
import MarcoMobile from "../components/MarcoMobile";

function Lista({ ruta = (id: number) => `/socios/${id}` }: { ruta?: (id: number) => string }) {
  const [filas, setFilas] = useState<Vencimiento[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    api<Vencimiento[]>("/vencimientos")
      .then(setFilas)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, []);

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col items-start gap-1">
        <span className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a] mobile:text-[20px]">
          Vencimientos
        </span>
        <span className="font-['Outfit'] text-[14px] font-[500] text-[#64748b]">
          Siguen viniendo con la membresía vencida, o les vence en los próximos 7 días
        </span>
      </div>
      {error ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span> : null}
      {filas === null && !error ? <span className="font-['Outfit'] text-[14px] text-[#64748b]">Cargando vencimientos...</span> : null}
      {filas && filas.length === 0 ? (
        <span className="font-['Outfit'] text-[14px] text-[#64748b]">No hay membresías por vencer en los próximos 7 días.</span>
      ) : null}
      {filas && filas.length > 0 ? (
        <div className="flex flex-col bg-white">
          {filas.map((fila) => (
            <Link
              key={fila.socio_id}
              to={ruta(fila.socio_id)}
              className="flex items-center justify-between gap-4 border-b border-solid border-[#f1f5f9] px-5 py-4 hover:bg-[#f8fafc]"
            >
              <div className="flex min-w-0 flex-col">
                <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">
                  {fila.apellido}, {fila.nombre}
                </span>
                <span className={`font-['Outfit'] text-[12px] ${fila.estado_cuenta === "Vencido" ? "text-[#dc2626]" : "text-[#64748b]"}`}>
                  {fila.dni} · {fila.estado_cuenta === "Vencido" ? "Vencida" : "Vigente"} · {fecha(fila.fecha_vencimiento)}
                </span>
              </div>
              <span className="font-['Outfit'] text-[14px] font-[700] text-[#0f172a]">{pesos(fila.monto)}</span>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export default function Vencimientos() {
  return (
    <div className="flex h-full w-full items-start bg-[#f4f5f7] mobile:flex-col">
      <DesktopSidebar activeItem="dashboard" />
      <div className="flex grow flex-col items-start self-stretch overflow-y-auto px-10 py-8 mobile:px-4 mobile:py-6">
        <Lista />
      </div>
    </div>
  );
}

export function VencimientosMobile() {
  return (
    <MarcoMobile active="dashboard">
      <Lista ruta={(id) => `/mobile/socios/${id}`} />
    </MarcoMobile>
  );
}
