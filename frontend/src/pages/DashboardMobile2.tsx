import MarcoMobile from "../components/MarcoMobile";
import ResumenOperativo from "../components/ResumenOperativo";

export default function DashboardMobile2() {
  return (
    <MarcoMobile active="dashboard">
      <ResumenOperativo
        compact
        rutaSocio={(id) => `/mobile/socios/${id}`}
        rutaAlta="/socios"
        rutaListado="/mobile/socios"
        rutaVencimientos="/mobile/vencimientos"
      />
    </MarcoMobile>
  );
}
