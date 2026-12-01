import type { ReactNode } from "react";
import MobileAppHeader from "./MobileAppHeader";
import MobileBottomNav from "./MobileBottomNav";

type NavItem = "dashboard" | "socios" | "asistencia" | "reportes" | "config";

export default function MarcoMobile({ active, children }: { active: NavItem; children: ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col items-center bg-[#e2e8f0]">
      <div className="flex h-full w-full max-w-[420px] flex-col bg-[#f4f5f7]">
        <MobileAppHeader />
        <div className="flex min-h-0 grow flex-col gap-4 overflow-y-auto px-4 py-5 [&>*]:shrink-0">{children}</div>
        <MobileBottomNav activeItem={active} />
      </div>
    </div>
  );
}
