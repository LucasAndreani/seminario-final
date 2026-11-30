import DesktopSidebar from "../components/DesktopSidebar";
import MapaMetricas from "../components/MapaMetricas";

export default function M_TricasAvanzadas() {
  return (
    <div className="flex h-full w-full items-stretch bg-[#f4f5f7] mobile:flex-col">
      <DesktopSidebar activeItem="reportes" />
      <div className="flex flex-1 flex-col items-stretch gap-6 overflow-auto px-10 py-8 mobile:px-4 mobile:py-6">
        <MapaMetricas />
      </div>
    </div>
  );
}
