import { useState, type FormEvent } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { ingresar, leerSesion } from "../api";

export default function Login() {
  const navigate = useNavigate();
  const [nombreUsuario, setNombreUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [enviando, setEnviando] = useState(false);

  if (leerSesion()) return <Navigate to="/dashboard" replace />;

  async function enviar(event: FormEvent) {
    event.preventDefault();
    setEnviando(true);
    setError("");
    try {
      await ingresar(nombreUsuario, password);
      navigate("/dashboard");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo ingresar");
    } finally {
      setEnviando(false);
    }
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-[#0a0a0a] px-4">
      <form onSubmit={enviar} className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-['Outfit'] text-[28px] font-[700] leading-[34px] text-white">
            GymMaximum
          </span>
          <span className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#a3a3a3]">
            Panel de gestión
          </span>
        </div>
        <label className="flex flex-col gap-2">
          <span className="font-['Outfit'] text-[12px] font-[600] uppercase tracking-wide text-[#a3a3a3]">
            Usuario
          </span>
          <input
            value={nombreUsuario}
            onChange={(event) => setNombreUsuario(event.target.value)}
            autoComplete="username"
            className="h-11 border border-solid border-[#262626] bg-[#171717] px-3 font-['Outfit'] text-[14px] text-white outline-none"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="font-['Outfit'] text-[12px] font-[600] uppercase tracking-wide text-[#a3a3a3]">
            Contraseña
          </span>
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            autoComplete="current-password"
            className="h-11 border border-solid border-[#262626] bg-[#171717] px-3 font-['Outfit'] text-[14px] text-white outline-none"
          />
        </label>
        {error ? (
          <span className="font-['Outfit'] text-[14px] font-[500] text-[#fca5a5]">{error}</span>
        ) : null}
        <button
          type="submit"
          disabled={enviando}
          className="h-11 bg-white font-['Outfit'] text-[14px] font-[600] text-[#0a0a0a] disabled:opacity-60"
        >
          {enviando ? "Ingresando..." : "Ingresar"}
        </button>
      </form>
    </div>
  );
}
