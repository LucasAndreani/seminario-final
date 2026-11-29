import { Link } from "react-router-dom";
import MobileAppHeader from "../components/MobileAppHeader";
import MobileBottomNav from "../components/MobileBottomNav";

const diary = [
  { name: "Ana García", time: "19:42", area: "Musculación", status: "Activo" },
  { name: "Sofía Martínez", time: "19:15", area: "Funcional", status: "Activo" },
  { name: "Valentina Gómez", time: "18:58", area: "Musculación", status: "Activo" },
  { name: "Lucía Fernández", time: "18:30", area: "Musculación", status: "En Riesgo" },
  { name: "Diego Torres", time: "18:12", area: "Spinning", status: "En Riesgo" },
  { name: "Martín López", time: "17:40", area: "Musculación", status: "Inactivo" },
];

function AsistenciaMobile() {
  return (
    <div className="flex h-full w-full flex-col items-center bg-[#e2e8f0]">
      <div className="flex w-full grow shrink-0 basis-0 flex-col bg-[#f4f5f7] max-w-[420px] items-stretch">
        <MobileAppHeader />
        <div className="flex w-full grow shrink-0 basis-0 flex-col gap-4 px-4 pt-5 pb-24 items-stretch overflow-y-auto">
          <div className="flex flex-col items-start gap-1">
            <span className="font-['Outfit'] text-[20px] font-[700] leading-[28px] text-[#0f172a]">
              Asistencia
            </span>
            <span className="font-['Outfit'] text-[13px] font-[400] leading-[18px] text-[#64748b]">
              Hoy · 86 check-ins
            </span>
          </div>
          <div className="flex flex-col gap-3">
            <span className="font-['Outfit'] text-[15px] font-[600] leading-[22px] text-[#0f172a]">
              Registrar ingreso
            </span>
            <div className="flex h-11 w-full items-center gap-2 border border-solid border-[#e2e8f0] px-3">
              <span className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#94a3b8]">
                Nombre o DNI...
              </span>
            </div>
            <div className="flex h-11 w-full items-center justify-center bg-[#0a0a0a]">
              <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#ffffff]">
                Registrar check-in
              </span>
            </div>
          </div>
          <span className="font-['Outfit'] text-[15px] font-[600] leading-[22px] text-[#0f172a]">
            Diario de hoy
          </span>
          {diary.map((row) => (
            <div
              key={`${row.name}-${row.time}`}
              className="flex w-full items-center justify-between border-b border-solid border-[#e2e8f0] py-3"
            >
              <div className="flex flex-col items-start gap-0.5">
                <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                  {row.name}
                </span>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#64748b]">
                  {row.area} · {row.time}
                </span>
              </div>
              <span
                className={`font-['Outfit'] text-[13px] font-[500] leading-[18px] ${
                  row.status === "Activo"
                    ? "text-[#15803d]"
                    : row.status === "En Riesgo"
                      ? "text-[#b45309]"
                      : "text-[#475569]"
                }`}
              >
                {row.status}
              </span>
            </div>
          ))}
          <Link
            to="/mobile/socios/1"
            className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#0a0a0a] text-center"
          >
            Ver ficha de ejemplo
          </Link>
        </div>
        <MobileBottomNav activeItem="asistencia" />
      </div>
    </div>
  );
}

export default AsistenciaMobile;
