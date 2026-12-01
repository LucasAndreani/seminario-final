import { useEffect, useState, useSyncExternalStore } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import { api, cerrarSesion, leerSesion } from "./api";
import DashboardOperativo from "./pages/DashboardOperativo";
import ListadoDeSocios from "./pages/ListadoDeSocios";
import FichaDelSocio from "./pages/FichaDelSocio";
import Login from "./pages/Login";
import M_TricasAvanzadas from "./pages/M_TricasAvanzadas";
import M_TricasMobile from "./pages/M_TricasMobile";
import FichaSocioMobile2 from "./pages/FichaSocioMobile2";
import SociosMobile from "./pages/SociosMobile";
import DashboardMobile2 from "./pages/DashboardMobile2";
import Asistencia from "./pages/Asistencia";
import AsistenciaMobile from "./pages/AsistenciaMobile";
import HistorialDePagos, { HistorialDePagosMobile } from "./pages/HistorialDePagos";
import Vencimientos, { VencimientosMobile } from "./pages/Vencimientos";
import Configuracion, { ConfiguracionMobile } from "./pages/Configuracion";

const pantallaChica = window.matchMedia("(max-width: 767px)");

function useCelular() {
  return useSyncExternalStore(
    (avisar) => {
      pantallaChica.addEventListener("change", avisar);
      return () => pantallaChica.removeEventListener("change", avisar);
    },
    () => pantallaChica.matches,
  );
}

function RequireAuth() {
  const [estado, setEstado] = useState<"revisando" | "ok" | "no">("revisando");
  const celular = useCelular();
  const { pathname, search } = useLocation();

  useEffect(() => {
    const sesion = leerSesion();
    if (!sesion) {
      cerrarSesion();
      setEstado("no");
      return;
    }
    api("/auth/me")
      .then(() => setEstado("ok"))
      .catch(() => setEstado("no"));
  }, []);

  if (estado === "revisando") return <div className="h-full w-full bg-[#0a0a0a]" />;
  if (estado === "no") return <Navigate to="/login" replace />;
  if (celular && !pathname.startsWith("/mobile")) {
    return <Navigate to={`/mobile${pathname === "/" ? "/dashboard" : pathname}${search}`} replace />;
  }
  return <Outlet />;
}

function App() {
  return (
    <BrowserRouter>
      <div className="h-full w-full">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<RequireAuth />}>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<DashboardOperativo />} />
            <Route path="/socios" element={<ListadoDeSocios />} />
            <Route path="/socios/:id" element={<FichaDelSocio />} />
            <Route path="/socios/:id/pagos" element={<HistorialDePagos />} />
            <Route path="/vencimientos" element={<Vencimientos />} />
            <Route path="/configuracion" element={<Configuracion />} />
            <Route path="/metricas" element={<M_TricasAvanzadas />} />
            <Route path="/asistencia" element={<Asistencia />} />
            <Route path="/mobile/dashboard" element={<DashboardMobile2 />} />
            <Route path="/mobile/socios" element={<SociosMobile />} />
            <Route path="/mobile/socios/:id" element={<FichaSocioMobile2 />} />
            <Route path="/mobile/socios/:id/pagos" element={<HistorialDePagosMobile />} />
            <Route path="/mobile/vencimientos" element={<VencimientosMobile />} />
            <Route path="/mobile/configuracion" element={<ConfiguracionMobile />} />
            <Route path="/mobile/metricas" element={<M_TricasMobile />} />
            <Route path="/mobile/asistencia" element={<AsistenciaMobile />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
