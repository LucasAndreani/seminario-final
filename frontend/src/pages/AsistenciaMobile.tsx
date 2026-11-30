import MarcoMobile from "../components/MarcoMobile";
import RegistroAsistencia from "../components/RegistroAsistencia";

export default function AsistenciaMobile() {
  return (
    <MarcoMobile active="asistencia">
      <RegistroAsistencia compact rutaSocio={(id) => `/mobile/socios/${id}`} />
    </MarcoMobile>
  );
}
