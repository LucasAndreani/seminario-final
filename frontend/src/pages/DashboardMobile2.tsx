import MarcoMobile from "../components/MarcoMobile";
import ResumenOperativo from "../components/ResumenOperativo";

export default function DashboardMobile2() {
  return (
    <MarcoMobile active="dashboard">
      <ResumenOperativo
        compact
        rutaSocio={(id) => `/mobile/socios/${id}`}
        rutaAlta="/mobile/socios?alta=1"
        rutaListado="/mobile/socios"
      />
    </MarcoMobile>
  );
}
