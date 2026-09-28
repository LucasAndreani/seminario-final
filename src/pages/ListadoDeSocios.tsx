import { Link } from "react-router-dom";
import DesktopSidebar from "../components/DesktopSidebar";

function ListadoDeSocios() {
  return (
    <div
      className="flex h-full w-full bg-[#f4f5f7] items-stretch mobile:flex-col"
      data-node-id="1ee5a7b5"
    >
      <DesktopSidebar activeItem="socios" />
      <div
        className="flex grow shrink-0 basis-0 flex-col gap-6 px-10 py-8 items-stretch overflow-y-auto mobile:px-4 mobile:py-6"
        data-node-id="feb9cec0"
      >
        <div
          className="flex items-end justify-between gap-4 mobile:flex-col mobile:items-start"
          data-node-id="a2aaa1c7"
        >
          <div
            className="flex flex-col items-start gap-1"
            data-node-id="94014f92"
          >
            <span
              className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a]"
              data-node-id="3672a85e"
            >
              Listado de Socios
            </span>
            <span
              className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#64748b]"
              data-node-id="0d040877"
            >
              1.248 socios registrados · 1.032 activos
            </span>
          </div>
          <div
            className="flex h-10 items-center gap-2 rounded-none bg-[#0a0a0a] px-4 shadow-[0px_1px_2px_0px_#0000000d] hover:bg-[#262626] mobile:w-full mobile:justify-center"
            data-node-id="4f2decf5"
          >
            <svg
              className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#ffffff] h-4 w-4"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              data-node-id="8c75f8f2"
            >
              <path
                d="M12 5v14m-7-7h14"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#ffffff]"
              data-node-id="150eea7b"
            >
              Nuevo Socio
            </span>
          </div>
        </div>
        <div
          className="flex items-center justify-between gap-4 mobile:flex-col mobile:gap-4 mobile:items-stretch"
          data-node-id="35841ca0"
        >
          <div
            className="flex h-10 w-80 flex-none items-center gap-2 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-3 mobile:w-full"
            data-node-id="2d5f3a63"
          >
            <svg
              className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#94a3b8] h-4 w-4 flex-none"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
              data-node-id="e511f1b2"
            >
              <ellipse
                cx="11"
                cy="11"
                rx="8"
                ry="8"
                fill="none"
                stroke="rgb(0 0 0)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="m21 21-4.3-4.3"
                fill="none"
                stroke="rgb(0 0 0)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#94a3b8]"
              data-node-id="d4dd1160"
            >
              Buscar por Nombre o DNI...
            </span>
          </div>
          <div
            className="flex items-center gap-2 mobile:flex-wrap"
            data-node-id="37604ac8"
          >
            <div
              className="flex h-9 items-center rounded-none bg-[#0a0a0a] px-4"
              data-node-id="8a7bed3e"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#ffffff]"
                data-node-id="b7fc601a"
              >
                Todos
              </span>
            </div>
            <div
              className="group flex h-9 items-center rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-4 hover:border-[#0a0a0a] hover:bg-[#0a0a0a]"
              data-node-id="25a739fa"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#475569] group-hover:text-[#ffffff]"
                data-node-id="6dc52600"
              >
                Activos
              </span>
            </div>
            <div
              className="group flex h-9 items-center rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-4 hover:border-[#0a0a0a] hover:bg-[#0a0a0a]"
              data-node-id="c8b364b6"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#475569] group-hover:text-[#ffffff]"
                data-node-id="18fff55d"
              >
                En Riesgo
              </span>
            </div>
            <div
              className="group flex h-9 items-center rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-4 hover:border-[#0a0a0a] hover:bg-[#0a0a0a]"
              data-node-id="d10b1780"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#475569] group-hover:text-[#ffffff]"
                data-node-id="97d1225e"
              >
                Inactivos
              </span>
            </div>
            <div className="group flex h-9 items-center rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-4 hover:border-[#0a0a0a] hover:bg-[#0a0a0a]">
              <span className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#475569] group-hover:text-[#ffffff]">
                Exportar CSV
              </span>
            </div>
          </div>
        </div>
        <div
          className="flex flex-col overflow-hidden rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] shadow-[0px_1px_2px_0px_#0000000d] items-stretch"
          data-node-id="66e81f8e"
        >
          <div
            className="flex items-center gap-4 border-b border-solid border-[#e2e8f0] bg-[#f8fafc] px-5 py-3"
            data-node-id="c5df96d2"
          >
            <span
              className="font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] flex-1 uppercase"
              data-node-id="c8a57317"
            >
              Nombre
            </span>
            <span
              className="w-28 flex-none font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] uppercase mobile:hidden"
              data-node-id="5641d2b5"
            >
              DNI
            </span>
            <span
              className="w-28 flex-none font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] uppercase"
              data-node-id="bc86c7f4"
            >
              Estado
            </span>
            <span
              className="w-36 flex-none font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] uppercase mobile:hidden"
              data-node-id="6143129c"
            >
              Última Asistencia
            </span>
            <span
              className="w-40 flex-none font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] uppercase mobile:hidden"
              data-node-id="f40d2bfa"
            >
              Próximo Vencimiento
            </span>
            <span
              className="w-20 flex-none font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] text-right uppercase"
              data-node-id="c371ba1b"
            >
              Score ↓
            </span>
            <span className="w-24 flex-none font-['Outfit'] text-[12px] font-[600] leading-[16px] tracking-wide text-[#64748b] text-right uppercase mobile:hidden">
              Acción
            </span>
          </div>
          <div
            className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] px-5 py-3.5 hover:bg-[#F8FAFC]"
            data-node-id="5ffc86af"
          >
            <div
              className="flex items-center gap-2.5 flex-1"
              data-node-id="efbe6182"
            >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#16a34a] h-4 w-4 flex-none"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="8cb5192c"
              >
                <path
                  d="M12 19V5m-7 7 7-7 7 7"
                  fill="none"
                  stroke="rgb(0 0 0)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                data-node-id="52593c3b"
              >
                Ana García
              </span>
            </div>
            <span
              className="w-28 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="7c674f52"
            >
              34.567.890
            </span>
            <div
              className="flex w-28 flex-none items-start"
              data-node-id="5b8c5b1c"
            >
              <div
                className="items-center self-stretch rounded-[9999px] bg-[#dcfce7] px-2.5 py-0.5 inline-flex"
                data-node-id="85d1c225"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#15803d]"
                  data-node-id="f374cbad"
                >
                  Activo
                </span>
              </div>
            </div>
            <span
              className="w-36 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="4661cb2f"
            >
              01 Jul 2026
            </span>
            <span
              className="w-40 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="e16c4553"
            >
              15 Ago 2026
            </span>
            <div
              className="flex w-20 flex-none items-center justify-end gap-2"
              data-node-id="01cd624a"
            >
              <div
                className="flex h-7 px-1.5 min-w-[38px] flex-none items-center justify-center rounded-[9999px] bg-[#dcfce7]"
                data-node-id="7c884fa1"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#15803d]"
                  data-node-id="f363846b"
                >
                  3/10
                </span>
              </div>
            </div>
            <Link
              to="/asistencia"
              className="group flex h-8 w-24 flex-none items-center justify-center border border-solid border-[#e2e8f0] bg-[#ffffff] hover:border-[#0a0a0a] hover:bg-[#0a0a0a] mobile:hidden"
            >
              <span className="font-['Outfit'] text-[12px] font-[600] leading-[16px] text-[#0f172a] group-hover:text-[#ffffff]">
                Check-in
              </span>
            </Link>
          </div>
          <div
            className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] px-5 py-3.5 hover:bg-[#F8FAFC]"
            data-node-id="627cea41"
          >
            <div
              className="flex items-center gap-2.5 flex-1"
              data-node-id="e0784482"
            >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#dc2626] h-4 w-4 flex-none"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="74bf3741"
              >
                <path
                  d="M12 5v14m-7-7 7 7 7-7"
                  fill="none"
                  stroke="rgb(0 0 0)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                data-node-id="ab3a7050"
              >
                Carlos Ruiz
              </span>
            </div>
            <span
              className="w-28 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="0d354e2c"
            >
              28.123.456
            </span>
            <div
              className="flex w-28 flex-none items-start"
              data-node-id="cd290b74"
            >
              <div
                className="items-center self-stretch rounded-[9999px] bg-[#fef3c7] px-2.5 py-0.5 inline-flex"
                data-node-id="7dfdadf1"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#b45309]"
                  data-node-id="763fb875"
                >
                  En Riesgo
                </span>
              </div>
            </div>
            <span
              className="w-36 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="195cef8a"
            >
              20 Jun 2026
            </span>
            <span
              className="w-40 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#b45309] mobile:hidden"
              data-node-id="ab97b1f1"
            >
              05 Jul 2026
            </span>
            <div
              className="flex w-20 flex-none items-center justify-end gap-2"
              data-node-id="1e58bae7"
            >
              <div
                className="flex h-7 px-1.5 min-w-[38px] flex-none items-center justify-center rounded-[9999px] bg-[#fee2e2]"
                data-node-id="11ae2e6d"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#b91c1c]"
                  data-node-id="e3c28791"
                >
                  8/10
                </span>
              </div>
            </div>
            <Link
              to="/asistencia"
              className="group flex h-8 w-24 flex-none items-center justify-center border border-solid border-[#e2e8f0] bg-[#ffffff] hover:border-[#0a0a0a] hover:bg-[#0a0a0a] mobile:hidden"
            >
              <span className="font-['Outfit'] text-[12px] font-[600] leading-[16px] text-[#0f172a] group-hover:text-[#ffffff]">
                Check-in
              </span>
            </Link>
          </div>
          <div
            className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] px-5 py-3.5 hover:bg-[#F8FAFC]"
            data-node-id="633d07a6"
          >
            <div
              className="flex items-center gap-2.5 flex-1"
              data-node-id="0e149527"
            >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#94a3b8] h-4 w-4 flex-none"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="790a0973"
              >
                <path
                  d="M5 12h14"
                  fill="none"
                  stroke="rgb(0 0 0)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                data-node-id="ce80a3b4"
              >
                Lucía Fernández
              </span>
            </div>
            <span
              className="w-28 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="10bedf27"
            >
              40.987.654
            </span>
            <div
              className="flex w-28 flex-none items-start"
              data-node-id="1d674127"
            >
              <div
                className="items-center self-stretch rounded-[9999px] bg-[#dcfce7] px-2.5 py-0.5 inline-flex"
                data-node-id="4fd3e20d"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#15803d]"
                  data-node-id="9d3c06e9"
                >
                  Activo
                </span>
              </div>
            </div>
            <span
              className="w-36 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="19196e5b"
            >
              30 Jun 2026
            </span>
            <span
              className="w-40 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="a7ea3d90"
            >
              22 Ago 2026
            </span>
            <div
              className="flex w-20 flex-none items-center justify-end gap-2"
              data-node-id="6f248c1c"
            >
              <div
                className="flex h-7 px-1.5 min-w-[38px] flex-none items-center justify-center rounded-[9999px] bg-[#fef3c7]"
                data-node-id="60fc5d8c"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#b45309]"
                  data-node-id="907fd38b"
                >
                  5/10
                </span>
              </div>
            </div>
            <Link
              to="/asistencia"
              className="group flex h-8 w-24 flex-none items-center justify-center border border-solid border-[#e2e8f0] bg-[#ffffff] hover:border-[#0a0a0a] hover:bg-[#0a0a0a] mobile:hidden"
            >
              <span className="font-['Outfit'] text-[12px] font-[600] leading-[16px] text-[#0f172a] group-hover:text-[#ffffff]">
                Check-in
              </span>
            </Link>
          </div>
          <div
            className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] px-5 py-3.5 hover:bg-[#F8FAFC]"
            data-node-id="b66fe856"
          >
            <div
              className="flex items-center gap-2.5 flex-1"
              data-node-id="b15af63e"
            >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#dc2626] h-4 w-4 flex-none"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="1077f8ad"
              >
                <path
                  d="M12 5v14m-7-7 7 7 7-7"
                  fill="none"
                  stroke="rgb(0 0 0)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                data-node-id="a621b47e"
              >
                Martín López
              </span>
            </div>
            <span
              className="w-28 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="23d0bd1a"
            >
              33.456.789
            </span>
            <div
              className="flex w-28 flex-none items-start"
              data-node-id="b67dde40"
            >
              <div
                className="items-center self-stretch rounded-[9999px] bg-[#f1f5f9] px-2.5 py-0.5 inline-flex"
                data-node-id="f4e75e99"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#475569]"
                  data-node-id="c7495a52"
                >
                  Inactivo
                </span>
              </div>
            </div>
            <span
              className="w-36 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="c3cfb261"
            >
              02 May 2026
            </span>
            <span
              className="w-40 flex-none font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#dc2626] mobile:hidden"
              data-node-id="87be51a5"
            >
              Vencido
            </span>
            <div
              className="flex w-20 flex-none items-center justify-end gap-2"
              data-node-id="290bf06b"
            >
              <div
                className="flex h-7 px-1.5 min-w-[38px] flex-none items-center justify-center rounded-[9999px] bg-[#fee2e2]"
                data-node-id="8fe289a3"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#b91c1c]"
                  data-node-id="497bf8b4"
                >
                  9/10
                </span>
              </div>
            </div>
            <Link
              to="/asistencia"
              className="group flex h-8 w-24 flex-none items-center justify-center border border-solid border-[#e2e8f0] bg-[#ffffff] hover:border-[#0a0a0a] hover:bg-[#0a0a0a] mobile:hidden"
            >
              <span className="font-['Outfit'] text-[12px] font-[600] leading-[16px] text-[#0f172a] group-hover:text-[#ffffff]">
                Check-in
              </span>
            </Link>
          </div>
          <div
            className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] px-5 py-3.5 hover:bg-[#F8FAFC]"
            data-node-id="9a2766ee"
          >
            <div
              className="flex items-center gap-2.5 flex-1"
              data-node-id="e2abc47b"
            >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#16a34a] h-4 w-4 flex-none"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="2b2962a5"
              >
                <path
                  d="M12 19V5m-7 7 7-7 7 7"
                  fill="none"
                  stroke="rgb(0 0 0)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                data-node-id="1854d332"
              >
                Sofía Martínez
              </span>
            </div>
            <span
              className="w-28 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="76243342"
            >
              45.678.123
            </span>
            <div
              className="flex w-28 flex-none items-start"
              data-node-id="c1418fd4"
            >
              <div
                className="items-center self-stretch rounded-[9999px] bg-[#dcfce7] px-2.5 py-0.5 inline-flex"
                data-node-id="8db8f00e"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#15803d]"
                  data-node-id="b6be8c2e"
                >
                  Activo
                </span>
              </div>
            </div>
            <span
              className="w-36 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="ebef339c"
            >
              02 Jul 2026
            </span>
            <span
              className="w-40 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="e6a76f88"
            >
              01 Sep 2026
            </span>
            <div
              className="flex w-20 flex-none items-center justify-end gap-2"
              data-node-id="975e15ad"
            >
              <div
                className="flex h-7 px-1.5 min-w-[38px] flex-none items-center justify-center rounded-[9999px] bg-[#dcfce7]"
                data-node-id="a043a353"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#15803d]"
                  data-node-id="5b3456e2"
                >
                  2/10
                </span>
              </div>
            </div>
            <Link
              to="/asistencia"
              className="group flex h-8 w-24 flex-none items-center justify-center border border-solid border-[#e2e8f0] bg-[#ffffff] hover:border-[#0a0a0a] hover:bg-[#0a0a0a] mobile:hidden"
            >
              <span className="font-['Outfit'] text-[12px] font-[600] leading-[16px] text-[#0f172a] group-hover:text-[#ffffff]">
                Check-in
              </span>
            </Link>
          </div>
          <div
            className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] px-5 py-3.5 hover:bg-[#F8FAFC]"
            data-node-id="2f804ee8"
          >
            <div
              className="flex items-center gap-2.5 flex-1"
              data-node-id="5fb22243"
            >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#94a3b8] h-4 w-4 flex-none"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="13da8498"
              >
                <path
                  d="M5 12h14"
                  fill="none"
                  stroke="rgb(0 0 0)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                data-node-id="7255ad74"
              >
                Diego Torres
              </span>
            </div>
            <span
              className="w-28 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="66723086"
            >
              29.876.543
            </span>
            <div
              className="flex w-28 flex-none items-start"
              data-node-id="ce5bad75"
            >
              <div
                className="items-center self-stretch rounded-[9999px] bg-[#fef3c7] px-2.5 py-0.5 inline-flex"
                data-node-id="74231d9e"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#b45309]"
                  data-node-id="55455ca4"
                >
                  En Riesgo
                </span>
              </div>
            </div>
            <span
              className="w-36 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="b57a0b7d"
            >
              25 Jun 2026
            </span>
            <span
              className="w-40 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#b45309] mobile:hidden"
              data-node-id="52f8527b"
            >
              10 Jul 2026
            </span>
            <div
              className="flex w-20 flex-none items-center justify-end gap-2"
              data-node-id="599ce3d8"
            >
              <div
                className="flex h-7 px-1.5 min-w-[38px] flex-none items-center justify-center rounded-[9999px] bg-[#fef3c7]"
                data-node-id="f9afc437"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#b45309]"
                  data-node-id="e82e375d"
                >
                  6/10
                </span>
              </div>
            </div>
            <Link
              to="/asistencia"
              className="group flex h-8 w-24 flex-none items-center justify-center border border-solid border-[#e2e8f0] bg-[#ffffff] hover:border-[#0a0a0a] hover:bg-[#0a0a0a] mobile:hidden"
            >
              <span className="font-['Outfit'] text-[12px] font-[600] leading-[16px] text-[#0f172a] group-hover:text-[#ffffff]">
                Check-in
              </span>
            </Link>
          </div>
          <div
            className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] px-5 py-3.5 hover:bg-[#F8FAFC]"
            data-node-id="256f2097"
          >
            <div
              className="flex items-center gap-2.5 flex-1"
              data-node-id="6c9bea97"
            >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#16a34a] h-4 w-4 flex-none"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="986d741e"
              >
                <path
                  d="M12 19V5m-7 7 7-7 7 7"
                  fill="none"
                  stroke="rgb(0 0 0)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                data-node-id="c73a48e6"
              >
                Valentina Gómez
              </span>
            </div>
            <span
              className="w-28 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="5d2c0707"
            >
              41.234.567
            </span>
            <div
              className="flex w-28 flex-none items-start"
              data-node-id="3505cc2b"
            >
              <div
                className="items-center self-stretch rounded-[9999px] bg-[#dcfce7] px-2.5 py-0.5 inline-flex"
                data-node-id="b4e545ff"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#15803d]"
                  data-node-id="81040ce3"
                >
                  Activo
                </span>
              </div>
            </div>
            <span
              className="w-36 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="4f9d3a8f"
            >
              01 Jul 2026
            </span>
            <span
              className="w-40 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="12b38b0d"
            >
              28 Ago 2026
            </span>
            <div
              className="flex w-20 flex-none items-center justify-end gap-2"
              data-node-id="485d3c05"
            >
              <div
                className="flex h-7 px-1.5 min-w-[38px] flex-none items-center justify-center rounded-[9999px] bg-[#dcfce7]"
                data-node-id="9afb8e77"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#15803d]"
                  data-node-id="db6f9e7f"
                >
                  4/10
                </span>
              </div>
            </div>
            <Link
              to="/asistencia"
              className="group flex h-8 w-24 flex-none items-center justify-center border border-solid border-[#e2e8f0] bg-[#ffffff] hover:border-[#0a0a0a] hover:bg-[#0a0a0a] mobile:hidden"
            >
              <span className="font-['Outfit'] text-[12px] font-[600] leading-[16px] text-[#0f172a] group-hover:text-[#ffffff]">
                Check-in
              </span>
            </Link>
          </div>
          <div
            className="flex items-center gap-4 px-5 py-3.5 hover:bg-[#F8FAFC]"
            data-node-id="24ebed1c"
          >
            <div
              className="flex items-center gap-2.5 flex-1"
              data-node-id="e4923606"
            >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#dc2626] h-4 w-4 flex-none"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="bdcebfc8"
              >
                <path
                  d="M12 5v14m-7-7 7 7 7-7"
                  fill="none"
                  stroke="rgb(0 0 0)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#0f172a]"
                data-node-id="259aa4b3"
              >
                Javier Díaz
              </span>
            </div>
            <span
              className="w-28 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="e67469f7"
            >
              30.111.222
            </span>
            <div
              className="flex w-28 flex-none items-start"
              data-node-id="6535122d"
            >
              <div
                className="items-center self-stretch rounded-[9999px] bg-[#f1f5f9] px-2.5 py-0.5 inline-flex"
                data-node-id="a7c004a8"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#475569]"
                  data-node-id="aa8939c7"
                >
                  Inactivo
                </span>
              </div>
            </div>
            <span
              className="w-36 flex-none font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] mobile:hidden"
              data-node-id="6a85f825"
            >
              15 Abr 2026
            </span>
            <span
              className="w-40 flex-none font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#dc2626] mobile:hidden"
              data-node-id="e2bdb216"
            >
              Vencido
            </span>
            <div
              className="flex w-20 flex-none items-center justify-end gap-2"
              data-node-id="31986a82"
            >
              <div
                className="flex h-7 px-1.5 min-w-[38px] flex-none items-center justify-center rounded-[9999px] bg-[#fee2e2]"
                data-node-id="7e6b0497"
              >
                <span
                  className="font-['Outfit'] text-[12px] font-[700] leading-[16px] text-[#b91c1c]"
                  data-node-id="564fced0"
                >
                  10/10
                </span>
              </div>
            </div>
            <Link
              to="/asistencia"
              className="group flex h-8 w-24 flex-none items-center justify-center border border-solid border-[#e2e8f0] bg-[#ffffff] hover:border-[#0a0a0a] hover:bg-[#0a0a0a] mobile:hidden"
            >
              <span className="font-['Outfit'] text-[12px] font-[600] leading-[16px] text-[#0f172a] group-hover:text-[#ffffff]">
                Check-in
              </span>
            </Link>
          </div>
        </div>
        <div
          className="flex items-center justify-between gap-4 mobile:flex-col mobile:items-start"
          data-node-id="88bf5575"
        >
          <span
            className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#64748b]"
            data-node-id="b191bf30"
          >
            Mostrando 8 de 1.248 socios
          </span>
          <div className="flex items-center gap-2" data-node-id="b1d11bcd">
            <div
              className="group flex h-9 items-center gap-2 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-3 hover:border-[#0a0a0a] hover:bg-[#0a0a0a]"
              data-node-id="90c9204b"
            >
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] h-4 w-4 group-hover:text-[#ffffff]"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="358f023e"
              >
                <path
                  d="m15 18-6-6 6-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#475569] group-hover:text-[#ffffff]"
                data-node-id="d87bc84a"
              >
                Anterior
              </span>
            </div>
            <div
              className="flex h-9 w-9 flex-none items-center justify-center rounded-none bg-[#0a0a0a]"
              data-node-id="adf9e630"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#ffffff]"
                data-node-id="671847cf"
              >
                1
              </span>
            </div>
            <div
              className="group flex h-9 w-9 flex-none items-center justify-center rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] hover:border-[#0a0a0a] hover:bg-[#0a0a0a]"
              data-node-id="137268fa"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#475569] group-hover:text-[#ffffff]"
                data-node-id="9bb4a2c7"
              >
                2
              </span>
            </div>
            <div
              className="group flex h-9 w-9 flex-none items-center justify-center rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] hover:border-[#0a0a0a] hover:bg-[#0a0a0a]"
              data-node-id="1f546c38"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#475569] group-hover:text-[#ffffff]"
                data-node-id="5ae6380f"
              >
                3
              </span>
            </div>
            <div
              className="group flex h-9 items-center gap-2 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-3 hover:border-[#0a0a0a] hover:bg-[#0a0a0a]"
              data-node-id="1ccce57f"
            >
              <span
                className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#475569] group-hover:text-[#ffffff]"
                data-node-id="ac3cc120"
              >
                Siguiente
              </span>
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#475569] h-4 w-4 group-hover:text-[#ffffff]"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
                data-node-id="ed5ee320"
              >
                <path
                  d="m9 18 6-6-6-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ListadoDeSocios;
