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
          <div
            className="flex w-full flex-col items-start gap-3"
            data-node-id="2d48b63b"
          >
            <div
              className="flex w-full flex-col items-start gap-1"
              data-node-id="42db5feb"
            >
              <span
                className="font-['Outfit'] text-[20px] font-[700] leading-[28px] text-[#0f172a]"
                data-node-id="da14f1a6"
              >
                Dashboard Operativo
              </span>
              <span
                className="font-['Outfit'] text-[13px] font-[500] leading-[18px] text-[#64748b]"
                data-node-id="ea6e2dfa"
              >
                Resumen general · Julio 2026
              </span>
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
          </div>
          <div
            className="w-full items-start gap-3 grid grid-cols-2"
            data-node-id="e18d483c"
          >
            <div
              className="flex flex-col items-start gap-2 self-stretch rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-4"
              data-node-id="84531473"
            >
              <div
                className="flex w-full items-center justify-between"
                data-node-id="36c22d74"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]"
                  data-node-id="ae2b1749"
                >
                  Socios Activos
                </span>
                <div
                  className="flex h-7 w-7 flex-none items-center justify-center rounded-none bg-[#f5f5f5]"
                  data-node-id="c4d518c7"
                >
                  <svg
                    className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                    width="1em"
                    height="1em"
                    viewBox="0 0 24 24"
                    data-node-id="9787eea7"
                  >
                    <path
                      d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                      fill="none"
                      stroke="rgb(220 38 38)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <ellipse
                      cx="9"
                      cy="7"
                      rx="4"
                      ry="4"
                      fill="none"
                      stroke="rgb(220 38 38)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M23 21v-2a4 4 0 0 0-3-3.87m-4-12a4 4 0 0 1 0 7.75"
                      fill="none"
                      stroke="rgb(220 38 38)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <span
                className="font-['Outfit'] text-[26px] font-[700] leading-[32px] text-[#0a0a0a]"
                data-node-id="6ab5b4a0"
              >
                842
              </span>
              <span
                className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#16a34a]"
                data-node-id="9a66a069"
              >
                +4.2% vs mes anterior
              </span>
            </div>
            <div
              className="flex flex-col items-start gap-2 self-stretch rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-4"
              data-node-id="6835788c"
            >
              <div
                className="flex w-full items-center justify-between"
                data-node-id="7976101d"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]"
                  data-node-id="52faea5e"
                >
                  En Riesgo
                </span>
                <div
                  className="flex h-7 w-7 flex-none items-center justify-center rounded-none bg-[#fffbeb]"
                  data-node-id="af875e5a"
                >
                  <svg
                    className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                    width="1em"
                    height="1em"
                    viewBox="0 0 24 24"
                    data-node-id="1499062e"
                  >
                    <path
                      d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0"
                      fill="none"
                      stroke="rgb(217 119 6)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 9v4m0 4h.01"
                      fill="none"
                      stroke="rgb(217 119 6)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <span
                className="font-['Outfit'] text-[26px] font-[700] leading-[32px] text-[#d97706]"
                data-node-id="146bb2e2"
              >
                57
              </span>
              <span
                className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#64748b]"
                data-node-id="57ea2bdb"
              >
                Requieren seguimiento
              </span>
            </div>
            <div
              className="flex flex-col items-start gap-2 self-stretch rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-4"
              data-node-id="ec91bf5e"
            >
              <div
                className="flex w-full items-center justify-between"
                data-node-id="f2a3e3fb"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]"
                  data-node-id="085f33f7"
                >
                  Inactivos
                </span>
                <div
                  className="flex h-7 w-7 flex-none items-center justify-center rounded-none bg-[#f1f5f9]"
                  data-node-id="a918f27b"
                >
                  <svg
                    className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                    width="1em"
                    height="1em"
                    viewBox="0 0 24 24"
                    data-node-id="d68a3fcf"
                  >
                    <path
                      d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"
                      fill="none"
                      stroke="rgb(100 116 139)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <ellipse
                      cx="9"
                      cy="7"
                      rx="4"
                      ry="4"
                      fill="none"
                      stroke="rgb(100 116 139)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17 11h6"
                      fill="none"
                      stroke="rgb(100 116 139)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <span
                className="font-['Outfit'] text-[26px] font-[700] leading-[32px] text-[#475569]"
                data-node-id="ec938a16"
              >
                128
              </span>
              <span
                className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#dc2626]"
                data-node-id="9a892937"
              >
                -1.8% vs mes anterior
              </span>
            </div>
            <div
              className="flex flex-col items-start gap-2 self-stretch rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-4"
              data-node-id="8aaeb0c5"
            >
              <div
                className="flex w-full items-center justify-between"
                data-node-id="8e6971e2"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]"
                  data-node-id="7ad575ac"
                >
                  Pagos Vencidos
                </span>
                <div
                  className="flex h-7 w-7 flex-none items-center justify-center rounded-none bg-[#fef2f2]"
                  data-node-id="9e61ec98"
                >
                  <svg
                    className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                    width="1em"
                    height="1em"
                    viewBox="0 0 24 24"
                    data-node-id="4aca2d80"
                  >
                    <rect
                      x="2"
                      y="5"
                      width="20"
                      height="14"
                      rx="2"
                      ry="2"
                      fill="none"
                      stroke="rgb(220 38 38)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M2 10h20m-10 5h.01"
                      fill="none"
                      stroke="rgb(220 38 38)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <span
                className="font-['Outfit'] text-[26px] font-[700] leading-[32px] text-[#dc2626]"
                data-node-id="7a119e04"
              >
                34
              </span>
              <span
                className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#dc2626]"
                data-node-id="a67c4aec"
              >
                $1.360.000 pendientes
              </span>
            </div>
          </div>
          <div className="flex w-full flex-col items-start gap-2 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-4">
            <div className="flex w-full items-center justify-between">
              <span className="font-['Outfit'] text-[13px] font-[500] leading-[18px] text-[#64748b]">
                Retención Mensual
              </span>
              <span className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a]">
                86,5%
              </span>
            </div>
            <span className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#dc2626]">
              -2,1% vs mes anterior
            </span>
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
              <div
                className="flex h-7 w-full flex-none items-start overflow-hidden rounded-none bg-[#f1f5f9]"
                data-node-id="dac3c7bd"
              >
                <div
                  className="flex items-center justify-center self-stretch bg-[#15803d] w-[68%]"
                  data-node-id="1dcf297d"
                >
                  <span
                    className="font-['Outfit'] text-[11px] font-[700] leading-[14px] text-[#ffffff]"
                    data-node-id="991195ba"
                  >
                    68%
                  </span>
                </div>
                <div
                  className="flex items-center justify-center self-stretch bg-[#86efac] w-[32%]"
                  data-node-id="8616e55d"
                >
                  <span
                    className="font-['Outfit'] text-[11px] font-[700] leading-[14px] text-[#166534]"
                    data-node-id="30e308fe"
                  >
                    32%
                  </span>
                </div>
              </div>
              <div
                className="flex w-full items-center justify-between"
                data-node-id="f5fd365c"
              >
                <div
                  className="flex items-center gap-1.5"
                  data-node-id="98b72f97"
                >
                  <div
                    className="flex h-2.5 w-2.5 flex-none items-start rounded-[2px] bg-[#15803d]"
                    data-node-id="58c93a0d"
                  />
                  <span
                    className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#64748b]"
                    data-node-id="792b3dee"
                  >
                    Cobrado
                  </span>
                  <span
                    className="font-['Outfit'] text-[11px] font-[700] leading-[14px] text-[#0f172a]"
                    data-node-id="13489d81"
                  >
                    $22.848.000
                  </span>
                </div>
                <div
                  className="flex items-center gap-1.5"
                  data-node-id="9e4457e6"
                >
                  <div
                    className="flex h-2.5 w-2.5 flex-none items-start rounded-[2px] bg-[#86efac]"
                    data-node-id="be8c2c1e"
                  />
                  <span
                    className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#64748b]"
                    data-node-id="3455fc9a"
                  >
                    Pendiente
                  </span>
                  <span
                    className="font-['Outfit'] text-[11px] font-[700] leading-[14px] text-[#0f172a]"
                    data-node-id="b5d1a9ac"
                  >
                    $10.752.000
                  </span>
                </div>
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
          <div
            className="flex w-full flex-col items-start gap-4 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5"
            data-node-id="6cac02c7"
          >
            <div
              className="flex w-full items-center justify-between"
              data-node-id="1c059b05"
            >
              <span
                className="font-['Outfit'] text-[16px] font-[700] leading-[24px] text-[#0f172a]"
                data-node-id="09b660b0"
              >
                Alertas de Riesgo
              </span>
              <div
                className="flex items-center justify-center rounded-[9999px] bg-[#fef2f2] px-2.5 py-1"
                data-node-id="8e173ca5"
              >
                <span
                  className="font-['Outfit'] text-[11px] font-[700] leading-[14px] text-[#dc2626]"
                  data-node-id="eb8c2b45"
                >
                  4 nuevas
                </span>
              </div>
            </div>
            <div
              className="flex w-full items-start gap-3 rounded-none border border-solid border-[#f1f5f9] bg-[#fafafa] px-3 py-3"
              data-node-id="a9703da6"
            >
              <div
                className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#fef2f2]"
                data-node-id="56bfa417"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="18007317"
                >
                  <path
                    d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0"
                    fill="none"
                    stroke="rgb(220 38 38)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 9v4m0 4h.01"
                    fill="none"
                    stroke="rgb(220 38 38)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div
                className="flex grow shrink-0 basis-0 flex-col items-start gap-1"
                data-node-id="ce38d27b"
              >
                <div
                  className="flex w-full items-center justify-between"
                  data-node-id="27b2bb87"
                >
                  <span
                    className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#0f172a]"
                    data-node-id="30a64c3d"
                  >
                    Lucía Fernández
                  </span>
                  <span
                    className="font-['Outfit'] text-[11px] font-[700] leading-[14px] text-[#dc2626]"
                    data-node-id="300fe05c"
                  >
                    Score 9/10
                  </span>
                </div>
                <span
                  className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#64748b]"
                  data-node-id="f8aba51b"
                >
                  Sin asistir hace 21 días
                </span>
              </div>
            </div>
            <div
              className="flex w-full items-start gap-3 rounded-none border border-solid border-[#f1f5f9] bg-[#fafafa] px-3 py-3"
              data-node-id="0e5b371c"
            >
              <div
                className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#fffbeb]"
                data-node-id="2fdb329a"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="78ffea00"
                >
                  <path
                    d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0"
                    fill="none"
                    stroke="rgb(217 119 6)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 9v4m0 4h.01"
                    fill="none"
                    stroke="rgb(217 119 6)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div
                className="flex grow shrink-0 basis-0 flex-col items-start gap-1"
                data-node-id="6f4913ba"
              >
                <div
                  className="flex w-full items-center justify-between"
                  data-node-id="5ca607b3"
                >
                  <span
                    className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#0f172a]"
                    data-node-id="8b55f1a7"
                  >
                    Diego Morales
                  </span>
                  <span
                    className="font-['Outfit'] text-[11px] font-[700] leading-[14px] text-[#dc2626]"
                    data-node-id="2f10b1ea"
                  >
                    Score 7/10
                  </span>
                </div>
                <span
                  className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#64748b]"
                  data-node-id="c8a6190f"
                >
                  Sin asistir hace 14 días
                </span>
              </div>
            </div>
            <div
              className="flex w-full items-start gap-3 rounded-none border border-solid border-[#f1f5f9] bg-[#fafafa] px-3 py-3"
              data-node-id="ea4c6867"
            >
              <div
                className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#fffbeb]"
                data-node-id="3d15dcc4"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="ab9f2808"
                >
                  <path
                    d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0"
                    fill="none"
                    stroke="rgb(217 119 6)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 9v4m0 4h.01"
                    fill="none"
                    stroke="rgb(217 119 6)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div
                className="flex grow shrink-0 basis-0 flex-col items-start gap-1"
                data-node-id="c8d85e86"
              >
                <div
                  className="flex w-full items-center justify-between"
                  data-node-id="0e484a16"
                >
                  <span
                    className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#0f172a]"
                    data-node-id="f01f4c21"
                  >
                    Sofía Castro
                  </span>
                  <span
                    className="font-['Outfit'] text-[11px] font-[700] leading-[14px] text-[#d97706]"
                    data-node-id="abaeaf0b"
                  >
                    Score 6/10
                  </span>
                </div>
                <span
                  className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#64748b]"
                  data-node-id="8e7dd8f3"
                >
                  Sin asistir hace 12 días
                </span>
              </div>
            </div>
            <div
              className="flex w-full items-start gap-3 rounded-none border border-solid border-[#f1f5f9] bg-[#fafafa] px-3 py-3"
              data-node-id="0aa88fd8"
            >
              <div
                className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#fef2f2]"
                data-node-id="d66b078c"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="f406b55d"
                >
                  <path
                    d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0"
                    fill="none"
                    stroke="rgb(220 38 38)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M12 9v4m0 4h.01"
                    fill="none"
                    stroke="rgb(220 38 38)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <div
                className="flex grow shrink-0 basis-0 flex-col items-start gap-1"
                data-node-id="b01e9368"
              >
                <div
                  className="flex w-full items-center justify-between"
                  data-node-id="0d614ca9"
                >
                  <span
                    className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#0f172a]"
                    data-node-id="d276b1fb"
                  >
                    Andrés Ponce
                  </span>
                  <span
                    className="font-['Outfit'] text-[11px] font-[700] leading-[14px] text-[#dc2626]"
                    data-node-id="2c2eb674"
                  >
                    Score 8/10
                  </span>
                </div>
                <span
                  className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#64748b]"
                  data-node-id="06ce3ff8"
                >
                  Sin asistir hace 19 días
                </span>
              </div>
            </div>
            <div
              className="flex w-full items-center justify-center rounded-none border border-solid border-[#e2e8f0] py-2.5"
              data-node-id="ffac7a53"
            >
              <span
                className="font-['Outfit'] text-[13px] font-[600] leading-[18px] text-[#dc2626]"
                data-node-id="6f9b76e2"
              >
                Ver todas las alertas
              </span>
            </div>
          </div>
        </div>
        <MobileBottomNav activeItem="dashboard" />
      </div>
    </div>
  );
}

export default DashboardMobile2;
