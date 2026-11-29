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
              Dashboard Operativo
            </span>
            <span
              className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]"
              data-node-id="6cbbdf26"
            >
              Resumen general · Julio 2026
            </span>
          </div>
          <div className="flex items-center gap-3" data-node-id="15dc1b11">
            <div
              className="flex items-center gap-2 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-3 py-2"
              data-node-id="f08caa11"
            >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="b8fea11c"
              >
                <rect
                  x="3"
                  y="4"
                  width="18"
                  height="18"
                  rx="2"
                  ry="2"
                  fill="none"
                  stroke="rgb(100 116 139)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M16 2v4M8 2v4m-5 4h18"
                  fill="none"
                  stroke="rgb(100 116 139)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#334155]"
                data-node-id="e5b16f37"
              >
                Este mes
              </span>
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
        <div
          className="w-full items-start gap-4 grid grid-cols-4 mobile:grid mobile:grid-cols-1"
          data-node-id="b05593cd"
        >
          <div
            className="flex flex-col items-start gap-3 self-stretch rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5"
            data-node-id="d1c21670"
          >
            <div
              className="flex w-full items-center justify-between"
              data-node-id="637bfe8b"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]"
                data-node-id="10cfbbe5"
              >
                Socios Activos
              </span>
              <div
                className="flex h-9 w-9 flex-none items-center justify-center rounded-none bg-[#f5f5f5]"
                data-node-id="bf75e2af"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-5 w-5"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="215316d0"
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
              className="font-['Outfit'] text-[30px] font-[700] leading-[36px] text-[#0a0a0a]"
              data-node-id="9c8c7f26"
            >
              842
            </span>
            <span
              className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#16a34a]"
              data-node-id="6c1b7513"
            >
              +4.2% vs mes anterior
            </span>
          </div>
          <div
            className="flex flex-col items-start gap-3 self-stretch rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5"
            data-node-id="4f15833e"
          >
            <div
              className="flex w-full items-center justify-between"
              data-node-id="1ac2f871"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]"
                data-node-id="2752cd0e"
              >
                En Riesgo
              </span>
              <div
                className="flex h-9 w-9 flex-none items-center justify-center rounded-none bg-[#fffbeb]"
                data-node-id="199be371"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-5 w-5"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="ec6827c7"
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
              className="font-['Outfit'] text-[30px] font-[700] leading-[36px] text-[#d97706]"
              data-node-id="e9f2cdab"
            >
              57
            </span>
            <span
              className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]"
              data-node-id="bb8f92a5"
            >
              Requieren seguimiento
            </span>
          </div>
          <div
            className="flex flex-col items-start gap-3 self-stretch rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5"
            data-node-id="e3c8d048"
          >
            <div
              className="flex w-full items-center justify-between"
              data-node-id="cc12ddb0"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]"
                data-node-id="e7e2d150"
              >
                Inactivos
              </span>
              <div
                className="flex h-9 w-9 flex-none items-center justify-center rounded-none bg-[#f1f5f9]"
                data-node-id="eeb735b5"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-5 w-5"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="fd7e9b5f"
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
              className="font-['Outfit'] text-[30px] font-[700] leading-[36px] text-[#475569]"
              data-node-id="20aab7ef"
            >
              128
            </span>
            <span
              className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#dc2626]"
              data-node-id="45e0e8ec"
            >
              -1.8% vs mes anterior
            </span>
          </div>
          <div
            className="flex flex-col items-start gap-3 self-stretch rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5"
            data-node-id="e1260202"
          >
            <div
              className="flex w-full items-center justify-between"
              data-node-id="554699c9"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]"
                data-node-id="0717d586"
              >
                Pagos Vencidos
              </span>
              <div
                className="flex h-9 w-9 flex-none items-center justify-center rounded-none bg-[#fef2f2]"
                data-node-id="1feabb10"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-5 w-5"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="e9a2b05c"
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
              className="font-['Outfit'] text-[30px] font-[700] leading-[36px] text-[#dc2626]"
              data-node-id="75d39c97"
            >
              34
            </span>
            <span
              className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#dc2626]"
              data-node-id="909afac2"
            >
              $1.360.000 pendientes
            </span>
          </div>
        </div>
        <div className="flex w-full flex-col items-start gap-3 self-stretch rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5">
          <div className="flex w-full items-center justify-between gap-4">
            <span className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]">
              Retención Mensual
            </span>
            <span className="font-['Outfit'] text-[30px] font-[700] leading-[36px] text-[#0f172a]">
              86,5%
            </span>
          </div>
          <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#dc2626]">
            -2,1% vs mes anterior
          </span>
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
              <div
                className="flex h-8 w-full flex-none items-start overflow-hidden rounded-none bg-[#f1f5f9]"
                data-node-id="f13f5394"
              >
                <div
                  className="flex items-center justify-center self-stretch bg-[#15803d] w-[68%]"
                  data-node-id="b7d1d555"
                >
                  <span
                    className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#ffffff]"
                    data-node-id="0c4f0169"
                  >
                    68%
                  </span>
                </div>
                <div
                  className="flex items-center justify-center self-stretch bg-[#86efac] w-[32%]"
                  data-node-id="c226a00f"
                >
                  <span
                    className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#166534]"
                    data-node-id="758d9328"
                  >
                    32%
                  </span>
                </div>
              </div>
              <div
                className="flex w-full items-center justify-between"
                data-node-id="37dcec4e"
              >
                <div
                  className="flex items-center gap-2"
                  data-node-id="6bb9e94e"
                >
                  <div
                    className="flex h-3 w-3 flex-none items-start rounded-[2px] bg-[#15803d]"
                    data-node-id="545e6908"
                  />
                  <span
                    className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]"
                    data-node-id="f9d60892"
                  >
                    Cobrado
                  </span>
                  <span
                    className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#0f172a]"
                    data-node-id="4b2c0d34"
                  >
                    $22.848.000
                  </span>
                </div>
                <div
                  className="flex items-center gap-2"
                  data-node-id="862024a2"
                >
                  <div
                    className="flex h-3 w-3 flex-none items-start rounded-[2px] bg-[#86efac]"
                    data-node-id="9799359a"
                  />
                  <span
                    className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]"
                    data-node-id="29208195"
                  >
                    Pendiente
                  </span>
                  <span
                    className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#0f172a]"
                    data-node-id="b833f8ca"
                  >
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
          <div
            className="flex w-96 flex-none flex-col items-start gap-4 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-6 py-6 mobile:w-full mobile:flex-none"
            data-node-id="03583cb9"
          >
            <div
              className="flex w-full items-center justify-between"
              data-node-id="39f96efc"
            >
              <span
                className="font-['Outfit'] text-[18px] font-[700] leading-[28px] text-[#0f172a]"
                data-node-id="309cc884"
              >
                Alertas de Riesgo
              </span>
              <div
                className="flex items-center justify-center rounded-[9999px] bg-[#fef2f2] px-2.5 py-1"
                data-node-id="e27c5292"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#dc2626]"
                  data-node-id="f762a17c"
                >
                  4 nuevas
                </span>
              </div>
            </div>
            <div
              className="flex w-full items-start gap-3 rounded-none border border-solid border-[#f1f5f9] bg-[#fafafa] px-3 py-3"
              data-node-id="ca2526d6"
            >
              <div
                className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#fef2f2]"
                data-node-id="f74882bb"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="f1452e1c"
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
                data-node-id="8de04e14"
              >
                <div
                  className="flex w-full items-center justify-between"
                  data-node-id="3b0d535d"
                >
                  <span
                    className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                    data-node-id="0f177080"
                  >
                    Lucía Fernández
                  </span>
                  <span
                    className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#dc2626]"
                    data-node-id="66179f89"
                  >
                    Score 9/10
                  </span>
                </div>
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]"
                  data-node-id="0836be94"
                >
                  Sin asistir hace 21 días
                </span>
              </div>
            </div>
            <div
              className="flex w-full items-start gap-3 rounded-none border border-solid border-[#f1f5f9] bg-[#fafafa] px-3 py-3"
              data-node-id="12f9da13"
            >
              <div
                className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#fffbeb]"
                data-node-id="c5f8ea7a"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="1e3c6a38"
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
                data-node-id="1f57eb77"
              >
                <div
                  className="flex w-full items-center justify-between"
                  data-node-id="f5db1ec2"
                >
                  <span
                    className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                    data-node-id="a17748ae"
                  >
                    Diego Morales
                  </span>
                  <span
                    className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#dc2626]"
                    data-node-id="d66ecb65"
                  >
                    Score 7/10
                  </span>
                </div>
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]"
                  data-node-id="45d16f95"
                >
                  Sin asistir hace 14 días
                </span>
              </div>
            </div>
            <div
              className="flex w-full items-start gap-3 rounded-none border border-solid border-[#f1f5f9] bg-[#fafafa] px-3 py-3"
              data-node-id="d057d435"
            >
              <div
                className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#fffbeb]"
                data-node-id="6de355b1"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="b124b1ae"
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
                data-node-id="2d9c4ace"
              >
                <div
                  className="flex w-full items-center justify-between"
                  data-node-id="eecfd65a"
                >
                  <span
                    className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                    data-node-id="2facab33"
                  >
                    Sofía Castro
                  </span>
                  <span
                    className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#d97706]"
                    data-node-id="bdd06de4"
                  >
                    Score 6/10
                  </span>
                </div>
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]"
                  data-node-id="2671441d"
                >
                  Sin asistir hace 12 días
                </span>
              </div>
            </div>
            <div
              className="flex w-full items-start gap-3 rounded-none border border-solid border-[#f1f5f9] bg-[#fafafa] px-3 py-3"
              data-node-id="ab7f82bd"
            >
              <div
                className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#fef2f2]"
                data-node-id="fa4df3a2"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#171717] h-4 w-4"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="863e8ad5"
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
                data-node-id="7bb62e7b"
              >
                <div
                  className="flex w-full items-center justify-between"
                  data-node-id="b5782779"
                >
                  <span
                    className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                    data-node-id="773fd99c"
                  >
                    Andrés Ponce
                  </span>
                  <span
                    className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#dc2626]"
                    data-node-id="0fb46828"
                  >
                    Score 8/10
                  </span>
                </div>
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]"
                  data-node-id="3c89e338"
                >
                  Sin asistir hace 19 días
                </span>
              </div>
            </div>
            <div
              className="flex w-full items-center justify-center rounded-none border border-solid border-[#e2e8f0] py-2.5"
              data-node-id="4ac5169f"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#dc2626]"
                data-node-id="5ee60b42"
              >
                Ver todas las alertas
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DashboardOperativo;
