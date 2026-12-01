import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type NavItem = "dashboard" | "socios" | "asistencia" | "reportes" | "config";

type MobileBottomNavProps = {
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
    label: "Dashboard",
    to: "/mobile/dashboard",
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
    label: "Socios",
    to: "/mobile/socios",
    icon: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="9" cy="7" rx="4" ry="4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: "asistencia",
    label: "Asistencia",
    to: "/mobile/asistencia",
    icon: (
      <>
        <ellipse cx="12" cy="12" rx="10" ry="10" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 6v6l4 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: "reportes",
    label: "Métricas",
    to: "/mobile/metricas",
    icon: (
      <>
        <path d="M3 3v18h18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="m18 9-5 5-3-3-4 4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: "config",
    label: "Config",
    to: "/mobile/configuracion",
    icon: (
      <>
        <ellipse cx="12" cy="12" rx="3" ry="3" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
];

export default function MobileBottomNav({ activeItem }: MobileBottomNavProps) {
  return (
    <div className="flex w-full flex-none items-center justify-around border-t border-solid border-[#e2e8f0] bg-[#ffffff] px-2 py-2.5">
      {navItems.map((item) => {
        const isActive = item.id === activeItem;
        return (
          <Link
            key={item.id}
            to={item.to}
            className="flex flex-col items-center gap-1 px-2 py-1"
          >
            <svg
              className={`h-5 w-5 ${isActive ? "text-[#dc2626]" : "text-[#94a3b8]"}`}
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
            >
              {item.icon}
            </svg>
            <span
              className={`font-['Outfit'] text-[11px] leading-[14px] ${
                isActive ? "font-[600] text-[#dc2626]" : "font-[500] text-[#94a3b8]"
              }`}
            >
              {item.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
}
