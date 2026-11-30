import { useEffect, useState, type FormEvent } from "react";
import { api, leerSesion } from "../api";
import DesktopSidebar from "../components/DesktopSidebar";
import MarcoMobile from "../components/MarcoMobile";

function Formulario() {
  const [dias, setDias] = useState("");
  const [personas, setPersonas] = useState("");
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");
  const admin = leerSesion()?.rol === "administrador";

  useEffect(() => {
    Promise.all([
      api<{ dias: number }>("/configuracion/umbral"),
      api<{ personas: number }>("/configuracion/capacidad"),
    ])
      .then(([umbral, capacidad]) => {
        setDias(String(umbral.dias));
        setPersonas(String(capacidad.personas));
      })
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, []);

  async function guardar(event: FormEvent) {
    event.preventDefault();
    setAviso("");
    setError("");
    try {
      const umbral = await api<{ dias: number }>("/configuracion/umbral", {
        method: "PUT",
        body: JSON.stringify({ dias: Number(dias) }),
      });
      const capacidad = await api<{ personas: number }>("/configuracion/capacidad", {
        method: "PUT",
        body: JSON.stringify({ personas: Number(personas) }),
      });
      setDias(String(umbral.dias));
      setPersonas(String(capacidad.personas));
      setAviso("Quedó guardado. Los días sin asistir recalcularon los scores.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo guardar");
    }
  }

  return (
    <form onSubmit={guardar} className="flex w-full max-w-xl flex-col gap-4 border border-solid border-[#e2e8f0] bg-white px-6 py-6">
      <div className="flex flex-col gap-1">
        <span className="font-['Outfit'] text-[24px] font-[700] text-[#0f172a] mobile:text-[20px]">Configuración</span>
        <span className="font-['Outfit'] text-[14px] text-[#64748b]">
          Días sin asistir para pasar a En riesgo, y cuántas personas entran a la vez.
        </span>
      </div>
      <label className="flex flex-col gap-2">
        <span className="font-['Outfit'] text-[12px] font-[600] uppercase text-[#64748b]">Días sin asistir</span>
        <span className="font-['Outfit'] text-[13px] text-[#64748b]">A partir de esta cantidad, un socio pasa a En riesgo.</span>
        <input
          value={dias}
          onChange={(event) => setDias(event.target.value)}
          inputMode="numeric"
          disabled={!admin}
          className="h-10 w-40 border border-solid border-[#e2e8f0] px-3 font-['Outfit'] text-[14px] text-[#0f172a] outline-none disabled:bg-[#f8fafc]"
        />
      </label>
      <label className="flex flex-col gap-2">
        <span className="font-['Outfit'] text-[12px] font-[600] uppercase text-[#64748b]">Capacidad</span>
        <span className="font-['Outfit'] text-[13px] text-[#64748b]">Personas que entran a la vez. Ese número es el 100% de la ocupación pico.</span>
        <input
          value={personas}
          onChange={(event) => setPersonas(event.target.value)}
          inputMode="numeric"
          disabled={!admin}
          className="h-10 w-40 border border-solid border-[#e2e8f0] px-3 font-['Outfit'] text-[14px] text-[#0f172a] outline-none disabled:bg-[#f8fafc]"
        />
      </label>
      {admin ? (
        <button type="submit" className="h-10 w-fit bg-[#0a0a0a] px-4 font-['Outfit'] text-[14px] font-[600] text-white">
          Guardar
        </button>
      ) : (
        <span className="font-['Outfit'] text-[14px] text-[#64748b]">Solo el administrador puede cambiar este valor.</span>
      )}
      {aviso ? <span className="font-['Outfit'] text-[14px] text-[#15803d]">{aviso}</span> : null}
      {error ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span> : null}
    </form>
  );
}

export default function Configuracion() {
  return (
    <div className="flex h-full w-full items-start bg-[#f4f5f7] mobile:flex-col">
      <DesktopSidebar activeItem="config" />
      <div className="flex grow flex-col items-start self-stretch overflow-y-auto px-10 py-8 mobile:px-4 mobile:py-6">
        <Formulario />
      </div>
    </div>
  );
}

export function ConfiguracionMobile() {
  return (
    <MarcoMobile active="config">
      <Formulario />
    </MarcoMobile>
  );
}
