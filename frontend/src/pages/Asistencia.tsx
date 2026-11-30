import DesktopSidebar from "../components/DesktopSidebar";
import RegistroAsistencia from "../components/RegistroAsistencia";

export default function Asistencia() {
  return (
    <div className="flex h-full w-full items-stretch bg-[#f4f5f7] mobile:flex-col">
      <DesktopSidebar activeItem="asistencia" />
      <div className="flex grow flex-col items-stretch gap-6 overflow-y-auto px-10 py-8 mobile:px-4 mobile:py-6">
        <RegistroAsistencia />
      </div>
    </div>
  );
}
