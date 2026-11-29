import { readFileSync, writeFileSync } from "fs";

function replaceBetween(content, startMarker, endMarker, replacement) {
  const start = content.indexOf(startMarker);
  const end = content.indexOf(endMarker, start);
  if (start === -1 || end === -1) {
    throw new Error(`Markers not found: ${startMarker.slice(0, 40)}...`);
  }
  return content.slice(0, start) + replacement + content.slice(end);
}

const desktopPages = [
  {
    file: "src/pages/DashboardOperativo.tsx",
    activeItem: "dashboard",
    start: `      <div
        className="flex w-64 flex-none flex-col items-start justify-between self-stretch bg-[#1e293b] px-4 py-6 mobile:w-full mobile:flex-none"`,
    end: `      <div
        className="flex grow shrink-0 basis-0 flex-col items-start gap-6 self-stretch px-10 py-8 overflow-y-auto mobile:px-4 mobile:py-6"`,
  },
  {
    file: "src/pages/ListadoDeSocios.tsx",
    activeItem: "socios",
    start: `      <div
        className="flex w-64 flex-none flex-col justify-between bg-[#1e293b] py-6 items-stretch mobile:w-full mobile:flex-none mobile:flex-row mobile:items-center mobile:py-3"`,
    end: `      <div
        className="flex grow shrink-0 basis-0 flex-col gap-6 px-10 py-8 items-stretch overflow-y-auto mobile:px-4 mobile:py-6"`,
  },
  {
    file: "src/pages/FichaDelSocio.tsx",
    activeItem: "socios",
    start: `      <div className="flex w-60 flex-none flex-col items-start gap-6 self-stretch bg-[#1e293b] px-4 py-6 min-w-[240px] mobile:hidden">`,
    end: `      <div className="flex flex-col items-start self-stretch bg-[#f4f5f7] flex-1 overflow-auto">`,
  },
  {
    file: "src/pages/M_TricasAvanzadas.tsx",
    activeItem: "reportes",
    start: `      <div
        className="flex w-64 flex-none flex-col justify-between bg-[#1e293b] py-6 items-stretch mobile:w-full mobile:flex-none"`,
    end: `      <div
        className="flex flex-col gap-8 px-10 py-10 flex-1 items-stretch overflow-auto mobile:px-4 mobile:py-6"`,
  },
];

for (const { file, activeItem, start, end } of desktopPages) {
  let content = readFileSync(file, "utf8");
  if (!content.includes("DesktopSidebar")) {
    content = `import DesktopSidebar from "../components/DesktopSidebar";\n\n${content}`;
  }
  content = replaceBetween(
    content,
    start,
    end,
    `      <DesktopSidebar activeItem="${activeItem}" />\n`
  );
  writeFileSync(file, content);
  console.log(`Updated desktop ${file}`);
}

const mobilePages = [
  {
    file: "src/pages/DashboardMobile2.tsx",
    activeItem: "dashboard",
    headerStart: `        <div
          className="flex w-full items-center justify-between border-b border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-3.5 gap-3"`,
    headerEnd: `        <div
          className="flex w-full grow shrink-0 basis-0 flex-col gap-4 px-4 pt-5 pb-24 items-stretch overflow-y-auto"`,
    navStart: `        <div
          className="flex w-full border-t border-solid border-[#e2e8f0] bg-[#ffffff] px-2 py-2.5 items-center justify-around"`,
    navEnd: `      </div>
    </div>
  );`,
  },
  {
    file: "src/pages/SociosMobile.tsx",
    activeItem: "socios",
    headerStart: `        <div
          className="flex w-full items-center justify-between border-b border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-3 gap-3"`,
    headerEnd: `        <div
          className="flex w-full grow shrink-0 basis-0 flex-col gap-4 px-4 pt-5 pb-24 items-stretch overflow-y-auto"`,
    navStart: `        <div
          className="flex w-full border-t border-solid border-[#e2e8f0] bg-[#ffffff] px-2 py-2.5 items-center justify-around"`,
    navEnd: `      </div>
    </div>
  );`,
  },
  {
    file: "src/pages/FichaSocioMobile2.tsx",
    activeItem: "socios",
    headerStart: `        <div
          className="flex w-full items-center justify-between border-b border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-3.5 gap-3"`,
    headerEnd: `        <div
          className="flex w-full grow shrink-0 basis-0 flex-col gap-4 px-4 pt-5 pb-24 items-stretch overflow-y-auto"`,
    navStart: `        <div
          className="flex w-full border-t border-solid border-[#e2e8f0] bg-[#ffffff] px-2 py-2.5 items-center justify-around"`,
    navEnd: `      </div>
    </div>
  );`,
  },
  {
    file: "src/pages/M_TricasMobile.tsx",
    activeItem: "reportes",
    headerStart: `        <div
          className="flex w-full items-center justify-between border-b border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-3.5 gap-3"`,
    headerEnd: `        <div
          className="flex w-full grow shrink-0 basis-0 flex-col gap-4 px-4 pt-5 pb-24 items-stretch overflow-y-auto"`,
    navStart: `        <div
          className="flex w-full border-t border-solid border-[#e2e8f0] bg-[#ffffff] px-2 py-2.5 items-center justify-around"`,
    navEnd: `      </div>
    </div>
  );`,
  },
];

for (const { file, activeItem, headerStart, headerEnd, navStart, navEnd } of mobilePages) {
  let content = readFileSync(file, "utf8");
  if (!content.includes("MobileAppHeader")) {
    content = `import MobileAppHeader from "../components/MobileAppHeader";\nimport MobileBottomNav from "../components/MobileBottomNav";\n\n${content}`;
  }
  content = replaceBetween(content, headerStart, headerEnd, "        <MobileAppHeader />\n");
  content = replaceBetween(
    content,
    navStart,
    navEnd,
    `        <MobileBottomNav activeItem="${activeItem}" />\n`
  );
  writeFileSync(file, content);
  console.log(`Updated mobile ${file}`);
}
