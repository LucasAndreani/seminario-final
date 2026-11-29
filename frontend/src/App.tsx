import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import DashboardOperativo from "./pages/DashboardOperativo";
import ListadoDeSocios from "./pages/ListadoDeSocios";
import FichaDelSocio from "./pages/FichaDelSocio";
import M_TricasAvanzadas from "./pages/M_TricasAvanzadas";
import M_TricasMobile from "./pages/M_TricasMobile";
import FichaSocioMobile2 from "./pages/FichaSocioMobile2";
import SociosMobile from "./pages/SociosMobile";
import DashboardMobile2 from "./pages/DashboardMobile2";
import Asistencia from "./pages/Asistencia";
import AsistenciaMobile from "./pages/AsistenciaMobile";

function App() {
  return (
    <BrowserRouter>
      <div className="h-full w-full">
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<DashboardOperativo />} />
          <Route path="/socios" element={<ListadoDeSocios />} />
          <Route path="/socios/:id" element={<FichaDelSocio />} />
          <Route path="/metricas" element={<M_TricasAvanzadas />} />
          <Route path="/asistencia" element={<Asistencia />} />
          <Route path="/mobile/dashboard" element={<DashboardMobile2 />} />
          <Route path="/mobile/socios" element={<SociosMobile />} />
          <Route path="/mobile/socios/:id" element={<FichaSocioMobile2 />} />
          <Route path="/mobile/metricas" element={<M_TricasMobile />} />
          <Route path="/mobile/asistencia" element={<AsistenciaMobile />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
