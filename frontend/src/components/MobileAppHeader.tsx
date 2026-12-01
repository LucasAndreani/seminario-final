import { useNavigate } from "react-router-dom";
import { cerrarSesion, leerSesion } from "../api";

export default function MobileAppHeader() {
  const navigate = useNavigate();
  const iniciales = (leerSesion()?.nombre_usuario ?? "GM").slice(0, 2).toUpperCase();

  return (
    <div className="flex w-full flex-none items-center justify-between gap-3 border-b border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-3.5">
      <div className="flex flex-col items-start">
        <span className="font-['Outfit'] text-[16px] font-[700] leading-[20px] text-[#0a0a0a]">
          GymMaximum
        </span>
        <span className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#64748b]">
          Panel de gestión
        </span>
      </div>
      <div className="flex flex-none items-center gap-3">
        <button
          type="button"
          onClick={() => {
            cerrarSesion();
            navigate("/login");
          }}
          className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#64748b]"
        >
          Salir
        </button>
        <div className="flex h-9 w-9 flex-none items-center justify-center rounded-[9999px] bg-[#334155]">
          <span className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#ffffff]">
            {iniciales}
          </span>
        </div>
      </div>
    </div>
  );
}
