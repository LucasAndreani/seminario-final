import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type NavItem = "dashboard" | "socios" | "pagos" | "reportes" | "config";

type DesktopSidebarProps = {
  activeItem: NavItem;
};

const navItems: {
  id: NavItem;
  label: string;
  to: string;
  icon: ReactNode;
}[] = [
  {
    id: "dashboard",
    label: "Dashboard Operativo",
    to: "/dashboard",
    icon: (
      <>
        <rect x="3" y="3" width="7" height="9" rx="1" ry="1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="14" y="3" width="7" height="5" rx="1" ry="1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="14" y="12" width="7" height="9" rx="1" ry="1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="3" y="16" width="7" height="5" rx="1" ry="1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: "socios",
    label: "Listado de Socios",
    to: "/socios",
    icon: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="9" cy="7" rx="4" ry="4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: "pagos",
    label: "Pagos",
    to: "/dashboard",
    icon: (
      <>
        <rect x="2" y="5" width="20" height="14" rx="2" ry="2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M2 10h20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: "reportes",
    label: "Reportes",
    to: "/metricas",
    icon: (
      <>
        <path d="M3 3v18h18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m18 9-5 5-3-3-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: "config",
    label: "Configuración",
    to: "/dashboard",
    icon: (
      <>
        <ellipse cx="12" cy="12" rx="3" ry="3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
];

export default function DesktopSidebar({ activeItem }: DesktopSidebarProps) {
  return (
    <div className="flex w-64 flex-none flex-col items-start justify-between self-stretch bg-[#1e293b] px-4 py-6 mobile:hidden">
      <div className="flex w-full flex-col items-start gap-8">
        <div className="flex w-full items-center gap-3 px-2">
          <div className="flex h-10 w-10 flex-none items-center justify-center rounded-[8px] bg-[#3b82f6]" />
          <div className="flex flex-col items-start">
            <span className="font-['Inter'] text-[16px] font-[700] leading-[20px] text-[#ffffff]">
              GymMaximum
            </span>
            <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#94a3b8]">
              Panel de gestión
            </span>
          </div>
        </div>
        <nav className="flex w-full flex-col items-start gap-1">
          {navItems.map((item) => {
            const isActive = item.id === activeItem;
            return (
              <Link
                key={item.id}
                to={item.to}
                className={`flex w-full items-center gap-3 rounded-[8px] px-3 py-2.5 ${
                  isActive ? "bg-[#3b82f6]" : ""
                }`}
              >
                <svg
                  className={`h-5 w-5 flex-none ${isActive ? "text-[#ffffff]" : "text-[#94a3b8]"}`}
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  {item.icon}
                </svg>
                <span
                  className={`font-['Inter'] text-[14px] leading-[20px] ${
                    isActive
                      ? "font-[600] text-[#ffffff]"
                      : "font-[500] text-[#cbd5e1]"
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="flex w-full items-center gap-3 border-t border-solid border-[#334155] px-2 pt-4">
        <div className="flex h-10 w-10 flex-none items-center justify-center rounded-[9999px] bg-[#3b82f6]">
          <span className="font-['Inter'] text-[14px] font-[700] leading-[20px] text-[#ffffff]">
            LA
          </span>
        </div>
        <div className="flex flex-col items-start">
          <span className="font-['Inter'] text-[14px] font-[600] leading-[20px] text-[#ffffff]">
            Lucas Andreani
          </span>
          <span className="font-['Inter'] text-[12px] font-[500] leading-[16px] text-[#94a3b8]">
            Administrador
          </span>
        </div>
      </div>
    </div>
  );
}
