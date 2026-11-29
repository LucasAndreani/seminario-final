import DesktopSidebar from "../components/DesktopSidebar";

function DashboardOperativo() {
  return (
    <div
      className="flex h-full w-full items-start bg-[#f4f5f7] mobile:flex-col"
      data-node-id="e0d6579b"
    >
      <DesktopSidebar activeItem="dashboard" />
      <div
        className="flex grow shrink-0 basis-0 flex-col items-start gap-6 self-stretch px-10 py-8 overflow-y-auto mobile:px-4 mobile:py-6"
        data-node-id="337520ec"
      >
        <div
          className="flex w-full flex-wrap items-end justify-between gap-4"
          data-node-id="fa99ca6f"
        >
          <div
            className="flex flex-col items-start gap-1"
            data-node-id="73aece58"
          >
            <span
              className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a] mobile:text-[20px] mobile:leading-[28px] mobile:tracking-normal"
              data-node-id="4b136af3"
            >
              Dashboard
            </span>
            <span
              className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]"
              data-node-id="6cbbdf26"
            >
              Resumen general · Julio 2026
            </span>
          </div>
          <div className="flex items-center gap-6 mobile:w-full mobile:justify-between">
            <div className="flex flex-col items-end gap-0.5">
              <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">
                Retención
              </span>
              <div className="flex items-baseline gap-2">
                <span className="font-['Outfit'] text-[18px] font-[700] leading-[24px] tracking-[-0.03em] text-[#0f172a]">
                  86,5%
                </span>
                <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#dc2626]">
                  -2,1%
                </span>
              </div>
            </div>
            <div
              className="flex items-center gap-2 rounded-none bg-[#0a0a0a] px-4 py-2 hover:bg-[#262626]"
              data-node-id="dafba6fe"
            >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#ffffff] h-4 w-4"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="f436825f"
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
                data-node-id="f8688f5d"
              >
                Nuevo socio
              </span>
            </div>
          </div>
        </div>
        <div className="grid w-full grid-cols-4 border-y border-solid border-[#e2e8f0] py-4 mobile:grid-cols-2">
          <div className="flex flex-col items-start gap-1 pr-6 mobile:border-b mobile:border-solid mobile:border-[#e2e8f0] mobile:pb-4">
            <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">
              Activos
            </span>
            <span className="font-['Outfit'] text-[30px] font-[700] leading-[36px] tracking-[-0.03em] text-[#0a0a0a]">
              842
            </span>
            <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#737373]">
              +4.2% vs mes anterior
            </span>
          </div>
          <div className="flex flex-col items-start gap-1 border-l border-solid border-[#e2e8f0] px-6 mobile:border-l-0 mobile:pl-0 mobile:pr-0 mobile:border-b mobile:border-solid mobile:border-[#e2e8f0] mobile:pb-4">
            <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">
              En riesgo
            </span>
            <span className="font-['Outfit'] text-[30px] font-[700] leading-[36px] tracking-[-0.03em] text-[#0a0a0a]">
              57
            </span>
            <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">
              Requieren seguimiento
            </span>
          </div>
          <div className="flex flex-col items-start gap-1 border-l border-solid border-[#e2e8f0] px-6 mobile:border-l-0 mobile:pl-0 mobile:pt-4 mobile:pr-6">
            <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">
              Inactivos
            </span>
            <span className="font-['Outfit'] text-[30px] font-[700] leading-[36px] tracking-[-0.03em] text-[#475569]">
              128
            </span>
            <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#737373]">
              -1.8% vs mes anterior
            </span>
          </div>
          <div className="flex flex-col items-start gap-1 border-l border-solid border-[#e2e8f0] pl-6 mobile:border-l-0 mobile:pl-0 mobile:pt-4">
            <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">
              Vencidos
            </span>
            <span className="font-['Outfit'] text-[30px] font-[700] leading-[36px] tracking-[-0.03em] text-[#dc2626]">
              34
            </span>
            <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#dc2626]">
              $1.360.000 pendientes
            </span>
          </div>
        </div>
        <div
          className="flex w-full items-start gap-6 mobile:flex-col"
          data-node-id="6258266a"
        >
          <div
            className="flex grow shrink-0 basis-0 flex-col items-start gap-6 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-6 py-6"
            data-node-id="a10f3cb9"
          >
            <div
              className="flex w-full items-start justify-between"
              data-node-id="8d73dce7"
            >
              <div
                className="flex flex-col items-start gap-1"
                data-node-id="297d0c29"
              >
                <span
                  className="font-['Outfit'] text-[18px] font-[700] leading-[28px] text-[#0f172a]"
                  data-node-id="9444946f"
                >
                  Ingresos Proyectados del Mes
                </span>
                <span
                  className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]"
                  data-node-id="aa772f7c"
                >
                  Meta de facturación · Julio 2026
                </span>
              </div>
              <span
                className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a]"
                data-node-id="98f08f6b"
              >
                $33.600.000
              </span>
            </div>
            <div
              className="flex w-full flex-col items-start gap-3"
              data-node-id="804de9f4"
            >
              <div className="h-1.5 w-full bg-[#e5e5e5]">
                <div className="h-full w-[68%] bg-[#15803d]" />
              </div>
              <div className="flex w-full flex-col items-start gap-2">
                <div className="flex w-full items-center justify-between gap-4">
                  <div className="flex flex-col items-start">
                    <span className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#737373]">
                      Cobrado
                    </span>
                    <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#a3a3a3]">
                      571 socios pagaron
                    </span>
                  </div>
                  <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] tabular-nums text-[#0f172a]">
                    $22.848.000
                  </span>
                </div>
                <div className="flex w-full items-center justify-between gap-4">
                  <div className="flex flex-col items-start">
                    <span className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#737373]">
                      Pendiente
                    </span>
                    <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#a3a3a3]">
                      269 socios deben
                    </span>
                  </div>
                  <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] tabular-nums text-[#0f172a]">
                    $10.752.000
                  </span>
                </div>
              </div>
            </div>
            <div
              className="flex w-full flex-col items-start gap-3 border-t border-solid border-[#e2e8f0] pt-5"
              data-node-id="6dbeb417"
            >
              <div
                className="flex w-full items-center justify-between"
                data-node-id="a5334744"
              >
                <span
                  className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#334155]"
                  data-node-id="d9326627"
                >
                  Membresías mensuales
                </span>
                <span
                  className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                  data-node-id="2f68f70c"
                >
                  $24.000.000
                </span>
              </div>
              <div
                className="flex w-full items-center justify-between"
                data-node-id="c8fe881d"
              >
                <span
                  className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#334155]"
                  data-node-id="685ebbc9"
                >
                  Planes anuales
                </span>
                <span
                  className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                  data-node-id="4da7840b"
                >
                  $6.400.000
                </span>
              </div>
              <div
                className="flex w-full items-center justify-between"
                data-node-id="71b55a32"
              >
                <span
                  className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#334155]"
                  data-node-id="1f01457c"
                >
                  Clases y personal training
                </span>
                <span
                  className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                  data-node-id="cd5af0e6"
                >
                  $3.200.000
                </span>
              </div>
            </div>
          </div>
          <div className="flex w-96 flex-none flex-col items-stretch mobile:w-full">
            <div className="flex items-baseline justify-between pb-2">
              <span className="font-['Outfit'] text-[18px] font-[700] leading-[28px] text-[#0f172a]">
                Alertas de Riesgo
              </span>
              <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#737373]">
                4 nuevas
              </span>
            </div>
            <div className="flex items-center gap-4 border-b border-solid border-[#e2e8f0] py-2">
              <span className="flex-1 font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] uppercase">
                Socio
              </span>
              <span className="w-12 flex-none text-right font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] uppercase">
                Score
              </span>
            </div>
            <div className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] py-3.5 hover:bg-[#F8FAFC]">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                  Lucía Fernández
                </span>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#64748b]">
                  Sin asistir hace 21 días
                </span>
              </div>
              <span className="w-12 flex-none text-right font-['Outfit'] text-[14px] font-[700] leading-[20px] tabular-nums text-[#b91c1c]">
                9/10
              </span>
            </div>
            <div className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] py-3.5 hover:bg-[#F8FAFC]">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                  Andrés Ponce
                </span>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#64748b]">
                  Sin asistir hace 19 días
                </span>
              </div>
              <span className="w-12 flex-none text-right font-['Outfit'] text-[14px] font-[700] leading-[20px] tabular-nums text-[#b91c1c]">
                8/10
              </span>
            </div>
            <div className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] py-3.5 hover:bg-[#F8FAFC]">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                  Diego Morales
                </span>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#64748b]">
                  Sin asistir hace 14 días
                </span>
              </div>
              <span className="w-12 flex-none text-right font-['Outfit'] text-[14px] font-[700] leading-[20px] tabular-nums text-[#b91c1c]">
                7/10
              </span>
            </div>
            <div className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] py-3.5 hover:bg-[#F8FAFC]">
              <div className="flex min-w-0 flex-1 flex-col">
                <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]">
                  Sofía Castro
                </span>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[16px] text-[#64748b]">
                  Sin asistir hace 12 días
                </span>
              </div>
              <span className="w-12 flex-none text-right font-['Outfit'] text-[14px] font-[700] leading-[20px] tabular-nums text-[#b45309]">
                6/10
              </span>
            </div>
            <span className="pt-3 font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0a0a0a]">
              Ver todas las alertas
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardOperativo;
