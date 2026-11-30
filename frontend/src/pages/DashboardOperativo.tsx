import DesktopSidebar from "../components/DesktopSidebar";
import ResumenOperativo from "../components/ResumenOperativo";

export default function DashboardOperativo() {
  return (
    <div className="flex h-full w-full items-start bg-[#f4f5f7] mobile:flex-col">
      <DesktopSidebar activeItem="dashboard" />
      <div className="flex grow flex-col items-start self-stretch overflow-y-auto px-10 py-8 mobile:px-4 mobile:py-6">
        <ResumenOperativo />
      </div>
    </div>
  );
}
