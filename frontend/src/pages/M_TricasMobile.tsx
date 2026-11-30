import MarcoMobile from "../components/MarcoMobile";
import MapaMetricas from "../components/MapaMetricas";

export default function M_TricasMobile() {
  return (
    <MarcoMobile active="reportes">
      <MapaMetricas compact />
    </MarcoMobile>
  );
}
