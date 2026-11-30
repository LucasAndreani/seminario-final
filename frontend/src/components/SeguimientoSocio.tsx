import { useEffect, useState, type FormEvent } from "react";
import { api, type ScoreDetalle } from "../api";

export default function SeguimientoSocio({
  socioId,
  mostrarFrecuencia,
}: {
  socioId: number;
  mostrarFrecuencia: boolean;
}) {
  const [score, setScore] = useState<ScoreDetalle | null>(null);
  const [texto, setTexto] = useState("");
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  async function cargar() {
    const detalle = await api<ScoreDetalle>(`/socios/${socioId}/score`);
    setScore(detalle);
    setTexto(detalle.mensaje?.texto ?? "");
  }

  useEffect(() => {
    cargar().catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, [socioId]);

  async function guardarMensaje(event: FormEvent) {
    event.preventDefault();
    setAviso("");
    try {
      const mensaje = await api<{ texto: string }>(`/socios/${socioId}/mensaje`, {
        method: "PATCH",
        body: JSON.stringify({ texto }),
      });
      setTexto(mensaje.texto);
      setAviso("Mensaje guardado.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo guardar");
    }
  }

  async function regenerar() {
    setAviso("");
    try {
      const mensaje = await api<{ texto: string }>(`/socios/${socioId}/mensaje/regenerar`, { method: "POST" });
      setTexto(mensaje.texto);
      setAviso("Se generó un mensaje nuevo.");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo regenerar");
    }
  }

  async function copiar() {
    await navigator.clipboard.writeText(texto);
    setAviso("Mensaje copiado.");
  }

  if (!score && !error) return <span className="font-['Outfit'] text-[14px] text-[#64748b]">Cargando score...</span>;
  if (!score) return <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span>;

  const inasistencia = score.factores.find((factor) => factor.factor === "inasistencia");
  const frecuencia = score.factores.find((factor) => factor.factor === "frecuencia");

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <span className="font-['Outfit'] text-[12px] font-[500] uppercase text-[#94a3b8]">Inasistencia</span>
        <span className="font-['Outfit'] text-[14px] font-[600] text-[#1e293b]">{inasistencia?.detalle || "—"}</span>
      </div>
      {mostrarFrecuencia ? (
        <div className="flex flex-col gap-1">
          <span className="font-['Outfit'] text-[12px] font-[500] uppercase text-[#94a3b8]">Frecuencia</span>
          <span className="font-['Outfit'] text-[14px] font-[600] text-[#1e293b]">{frecuencia?.detalle || "—"}</span>
        </div>
      ) : null}
      {score.categoria === "En riesgo" ? (
        <form onSubmit={guardarMensaje} className="flex flex-col gap-3 border-t border-solid border-[#e2e8f0] pt-4">
          <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">Mensaje</span>
          <textarea
            value={texto}
            onChange={(event) => setTexto(event.target.value)}
            rows={4}
            className="w-full border border-solid border-[#e2e8f0] px-3 py-2 font-['Outfit'] text-[14px] text-[#0f172a] outline-none"
          />
          <div className="flex flex-wrap gap-2">
            <button type="submit" className="h-9 bg-[#0a0a0a] px-3 font-['Outfit'] text-[13px] font-[600] text-white">
              Guardar
            </button>
            <button type="button" onClick={regenerar} className="h-9 border border-solid border-[#e2e8f0] px-3 font-['Outfit'] text-[13px] font-[600] text-[#0f172a]">
              Regenerar
            </button>
            <button type="button" onClick={copiar} className="h-9 border border-solid border-[#e2e8f0] px-3 font-['Outfit'] text-[13px] font-[600] text-[#0f172a]">
              Copiar
            </button>
          </div>
        </form>
      ) : null}
      {aviso ? <span className="font-['Outfit'] text-[13px] text-[#15803d]">{aviso}</span> : null}
      {error ? <span className="font-['Outfit'] text-[13px] text-[#b91c1c]">{error}</span> : null}
    </div>
  );
}
