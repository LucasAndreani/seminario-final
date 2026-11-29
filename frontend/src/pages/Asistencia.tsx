import { Link } from "react-router-dom";
import DesktopSidebar from "../components/DesktopSidebar";

const diary = [
  { name: "Ana García", dni: "34.567.890", time: "19:42", area: "Musculación", status: "Activo" },
  { name: "Sofía Martínez", dni: "45.678.123", time: "19:15", area: "Funcional", status: "Activo" },
  { name: "Valentina Gómez", dni: "41.234.567", time: "18:58", area: "Musculación", status: "Activo" },
  { name: "Lucía Fernández", dni: "40.987.654", time: "18:30", area: "Musculación", status: "En riesgo" },
  { name: "Diego Torres", dni: "29.876.543", time: "18:12", area: "Spinning", status: "En riesgo" },
  { name: "Martín López", dni: "33.456.789", time: "17:40", area: "Musculación", status: "Activo" },
];

function Asistencia() {
  return (
    <div className="flex h-full w-full bg-[#f4f5f7] items-stretch mobile:flex-col">
      <DesktopSidebar activeItem="asistencia" />
      <div className="flex grow shrink-0 basis-0 flex-col gap-6 px-10 py-8 items-stretch overflow-y-auto mobile:px-4 mobile:py-6">
        <div className="flex items-end justify-between gap-4 mobile:flex-col mobile:items-start">
          <div className="flex flex-col items-start gap-1">
            <span className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a]">
              Asistencia
            </span>
            <span className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#64748b]">
              Recepción · Hoy 27 Sep 2026 · 86 check-ins
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-4 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-6 py-6">
          <span className="font-['Outfit'] text-[16px] font-[600] leading-[24px] text-[#0f172a]">
            Registrar ingreso
          </span>
          <span className="font-['Outfit'] text-[13px] font-[400] leading-[20px] text-[#64748b]">
            Buscá por nombre o DNI. La fecha y hora se guardan solas. No se permite otro check-in del mismo socio en 1 hora.
          </span>
          <div className="flex items-center gap-3 mobile:flex-col mobile:items-stretch">
            <div className="flex h-12 flex-1 items-center gap-2 border border-solid border-[#e2e8f0] bg-[#ffffff] px-4">
              <svg className="h-5 w-5 flex-none text-[#94a3b8]" viewBox="0 0 24 24">
                <ellipse cx="11" cy="11" rx="8" ry="8" fill="none" stroke="currentColor" strokeWidth="2" />
                <path d="m21 21-4.3-4.3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <span className="font-['Outfit'] text-[16px] font-[400] leading-[24px] text-[#94a3b8]">
                Nombre o DNI...
              </span>
            </div>
            <div className="flex h-12 items-center bg-[#0a0a0a] px-5 hover:bg-[#262626] mobile:justify-center">
              <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#ffffff]">
                Registrar check-in
              </span>
            </div>
          </div>
          <div className="flex items-center justify-between gap-4 border border-solid border-[#e2e8f0] bg-[#f8fafc] px-4 py-3 mobile:flex-col mobile:items-start">
            <div className="flex flex-col items-start gap-0.5">
              <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                Última coincidencia · Ana García
              </span>
              <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#64748b]">
                DNI 34.567.890 · Activo · Score 3/10 · Último ingreso hoy 19:42
              </span>
            </div>
            <Link
              to="/socios/1"
              className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#dc2626]"
            >
              Ver ficha
            </Link>
          </div>
        </div>

        <div className="flex flex-col overflow-hidden rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] items-stretch">
          <div className="flex items-center justify-between border-b border-solid border-[#e2e8f0] bg-[#f8fafc] px-5 py-3">
            <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
              Diario de hoy
            </span>
            <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">
              6 últimos ingresos
            </span>
          </div>
          <div className="flex items-center gap-4 border-b border-solid border-[#e2e8f0] bg-[#f8fafc] px-5 py-3 mobile:hidden">
            <span className="w-16 flex-none font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] uppercase">
              Hora
            </span>
            <span className="flex-1 font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] uppercase">
              Socio
            </span>
            <span className="w-28 flex-none font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] uppercase">
              DNI
            </span>
            <span className="w-36 flex-none font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] uppercase">
              Área
            </span>
            <span className="w-28 flex-none font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] uppercase">
              Estado
            </span>
          </div>
          {diary.map((row) => (
            <div
              key={`${row.dni}-${row.time}`}
              className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] px-5 py-3.5 hover:bg-[#F8FAFC] mobile:flex-col mobile:items-start"
            >
              <span className="w-16 flex-none font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                {row.time}
              </span>
              <span className="flex-1 font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                {row.name}
              </span>
              <span className="w-28 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden">
                {row.dni}
              </span>
              <span className="w-36 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569]">
                {row.area}
              </span>
              <div className="w-28 flex-none">
                <div
                  className={`inline-flex items-center rounded-[9999px] px-2.5 py-0.5 ${
                    row.status === "Activo" ? "bg-[#dcfce7]" : "bg-[#fef3c7]"
                  }`}
                >
                  <span
                    className={`font-['Outfit'] text-[12px] font-[500] leading-[16px] ${
                      row.status === "Activo" ? "text-[#15803d]" : "text-[#b45309]"
                    }`}
                  >
                    {row.status}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Asistencia;
