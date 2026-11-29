import MobileAppHeader from "../components/MobileAppHeader";
import MobileBottomNav from "../components/MobileBottomNav";

function DashboardMobile2() {
  return (
    <div
      className="flex h-full w-full flex-col items-center bg-[#e2e8f0]"
      data-node-id="f3839b8b"
    >
      <div
        className="flex w-full grow shrink-0 basis-0 flex-col bg-[#f4f5f7] max-w-[420px] items-stretch"
        data-node-id="632fb4a3"
      >
        <MobileAppHeader />
        <div
          className="flex w-full grow shrink-0 basis-0 flex-col gap-4 px-4 pt-5 pb-24 items-stretch overflow-y-auto"
          data-node-id="fdfed1a0"
        >
          <div className="flex w-full items-start justify-between gap-3">
            <div className="flex flex-col items-start gap-1">
              <span className="font-['Outfit'] text-[20px] font-[700] leading-[28px] text-[#0f172a]">
                Dashboard
              </span>
              <span className="font-['Outfit'] text-[13px] font-[500] leading-[18px] text-[#64748b]">
                Resumen general · Julio 2026
              </span>
            </div>
            <div className="flex flex-col items-end gap-0.5 pt-0.5">
              <span className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#64748b]">
                Retención
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="font-['Outfit'] text-[16px] font-[700] leading-[20px] tracking-[-0.03em] text-[#0f172a]">
                  86,5%
                </span>
                <span className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#dc2626]">
                  -2,1%
                </span>
              </div>
            </div>
          </div>
          <div
            className="flex w-full items-center justify-center gap-2 rounded-none bg-[#0a0a0a] px-4 py-2.5 hover:bg-[#262626]"
            data-node-id="683d798e"
          >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#ffffff] h-4 w-4 flex-none"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="20bfd5a9"
              >
                <path
                  d="M12 5v14m-7-7h14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#ffffff]"
                data-node-id="101455d9"
              >
                Nuevo socio
              </span>
            </div>
          <div className="grid w-full grid-cols-2 border-y border-solid border-[#e2e8f0] py-3">
            <div className="flex flex-col items-start gap-0.5 border-b border-solid border-[#e2e8f0] pb-3 pr-4">
              <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">
                Activos
              </span>
              <span className="font-['Outfit'] text-[22px] font-[700] leading-[28px] tracking-[-0.03em] text-[#0a0a0a]">
                842
              </span>
              <span className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#737373]">
                +4.2% vs mes anterior
              </span>
            </div>
            <div className="flex flex-col items-start gap-0.5 border-b border-solid border-[#e2e8f0] pb-3 pl-4">
              <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">
                En riesgo
              </span>
              <span className="font-['Outfit'] text-[22px] font-[700] leading-[28px] tracking-[-0.03em] text-[#0a0a0a]">
                57
              </span>
              <span className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#64748b]">
                Requieren seguimiento
              </span>
            </div>
            <div className="flex flex-col items-start gap-0.5 pt-3 pr-4">
              <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">
                Inactivos
              </span>
              <span className="font-['Outfit'] text-[22px] font-[700] leading-[28px] tracking-[-0.03em] text-[#475569]">
                128
              </span>
              <span className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#737373]">
                -1.8% vs mes anterior
              </span>
            </div>
            <div className="flex flex-col items-start gap-0.5 pt-3 pl-4">
              <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">
                Vencidos
              </span>
              <span className="font-['Outfit'] text-[22px] font-[700] leading-[28px] tracking-[-0.03em] text-[#dc2626]">
                34
              </span>
              <span className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#dc2626]">
                $1.360.000 pendientes
              </span>
            </div>
          </div>
          <div
            className="flex w-full flex-col items-start gap-4 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5"
            data-node-id="273af17a"
          >
            <div
              className="flex w-full flex-col items-start gap-1"
              data-node-id="9355c724"
            >
              <span
                className="font-['Outfit'] text-[16px] font-[700] leading-[24px] text-[#0f172a]"
                data-node-id="2c14ebd7"
              >
                Ingresos Proyectados del Mes
              </span>
              <span
                className="font-['Outfit'] text-[13px] font-[500] leading-[18px] text-[#64748b]"
                data-node-id="49f8c9bd"
              >
                Meta de facturación · Julio 2026
              </span>
            </div>
            <span
              className="font-['Outfit'] text-[28px] font-[700] leading-[36px] text-[#0f172a]"
              data-node-id="f8609ab1"
            >
              $33.600.000
            </span>
            <div
              className="flex w-full flex-col items-start gap-2.5"
              data-node-id="5e67f278"
            >
              <div className="h-1.5 w-full bg-[#e5e5e5]">
                <div className="h-full w-[68%] bg-[#15803d]" />
              </div>
              <div className="flex w-full items-center justify-between">
                <div className="flex flex-col items-start">
                  <span className="font-['Outfit'] text-[13px] font-[500] leading-[18px] text-[#737373]">
                    Cobrado
                  </span>
                  <span className="font-['Outfit'] text-[11px] font-[400] leading-[14px] text-[#a3a3a3]">
                    571 socios pagaron
                  </span>
                </div>
                <span className="font-['Outfit'] text-[13px] font-[600] leading-[18px] tabular-nums text-[#0f172a]">
                  $22.848.000
                </span>
              </div>
              <div className="flex w-full items-center justify-between">
                <div className="flex flex-col items-start">
                  <span className="font-['Outfit'] text-[13px] font-[500] leading-[18px] text-[#737373]">
                    Pendiente
                  </span>
                  <span className="font-['Outfit'] text-[11px] font-[400] leading-[14px] text-[#a3a3a3]">
                    269 socios deben
                  </span>
                </div>
                <span className="font-['Outfit'] text-[13px] font-[600] leading-[18px] tabular-nums text-[#0f172a]">
                  $10.752.000
                </span>
              </div>
            </div>
            <div
              className="flex w-full flex-col items-start gap-3 border-t border-solid border-[#e2e8f0] pt-4"
              data-node-id="44be33b1"
            >
              <div
                className="flex w-full items-center justify-between"
                data-node-id="2a59d92c"
              >
                <span
                  className="font-['Outfit'] text-[13px] font-[500] leading-[18px] text-[#334155]"
                  data-node-id="f8b60bef"
                >
                  Membresías mensuales
                </span>
                <span
                  className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#0f172a]"
                  data-node-id="c90f3f7f"
                >
                  $24.000.000
                </span>
              </div>
              <div
                className="flex w-full items-center justify-between"
                data-node-id="bce9e6c9"
              >
                <span
                  className="font-['Outfit'] text-[13px] font-[500] leading-[18px] text-[#334155]"
                  data-node-id="55467836"
                >
                  Planes anuales
                </span>
                <span
                  className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#0f172a]"
                  data-node-id="5fdef24a"
                >
                  $6.400.000
                </span>
              </div>
              <div
                className="flex w-full items-center justify-between"
                data-node-id="eff698c0"
              >
                <span
                  className="font-['Outfit'] text-[13px] font-[500] leading-[18px] text-[#334155]"
                  data-node-id="29fd71e2"
                >
                  Clases y personal training
                </span>
                <span
                  className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#0f172a]"
                  data-node-id="4734e5bb"
                >
                  $3.200.000
                </span>
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col items-stretch">
            <div className="flex items-baseline justify-between pb-2">
              <span className="font-['Outfit'] text-[16px] font-[700] leading-[24px] text-[#0f172a]">
                Alertas de Riesgo
              </span>
              <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#737373]">
                4 nuevas
              </span>
            </div>
            <div className="flex items-center gap-3 border-b border-solid border-[#e2e8f0] py-2">
              <span className="flex-1 font-['Outfit'] text-[11px] font-[600] leading-[14px] tracking-wide text-[#64748b] uppercase">
                Socio
              </span>
              <span className="w-10 flex-none text-right font-['Outfit'] text-[11px] font-[600] leading-[14px] tracking-wide text-[#64748b] uppercase">
                Score
              </span>
            </div>
            <div className="flex items-center gap-3 border-b border-solid border-[#f1f5f9] py-3">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                  Lucía Fernández
                </span>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#64748b]">
                  Sin asistir hace 21 días
                </span>
              </div>
              <span className="w-10 flex-none text-right font-['Outfit'] text-[13px] font-[700] leading-[18px] tabular-nums text-[#b91c1c]">
                9/10
              </span>
            </div>
            <div className="flex items-center gap-3 border-b border-solid border-[#f1f5f9] py-3">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                  Andrés Ponce
                </span>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#64748b]">
                  Sin asistir hace 19 días
                </span>
              </div>
              <span className="w-10 flex-none text-right font-['Outfit'] text-[13px] font-[700] leading-[18px] tabular-nums text-[#b91c1c]">
                8/10
              </span>
            </div>
            <div className="flex items-center gap-3 border-b border-solid border-[#f1f5f9] py-3">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                  Diego Morales
                </span>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#64748b]">
                  Sin asistir hace 14 días
                </span>
              </div>
              <span className="w-10 flex-none text-right font-['Outfit'] text-[13px] font-[700] leading-[18px] tabular-nums text-[#b91c1c]">
                7/10
              </span>
            </div>
            <div className="flex items-center gap-3 border-b border-solid border-[#f1f5f9] py-3">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                  Sofía Castro
                </span>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#64748b]">
                  Sin asistir hace 12 días
                </span>
              </div>
              <span className="w-10 flex-none text-right font-['Outfit'] text-[13px] font-[700] leading-[18px] tabular-nums text-[#b45309]">
                6/10
              </span>
            </div>
            <span className="pt-3 font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#0a0a0a]">
              Ver todas las alertas
            </span>
          </div>
        </div>
        <MobileBottomNav activeItem="dashboard" />
      </div>
    </div>
  );
}

export default DashboardMobile2;
