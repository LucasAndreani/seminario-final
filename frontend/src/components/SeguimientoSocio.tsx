import { useEffect, useState, type FormEvent } from "react";
import {
  api,
  fechaHora,
  type Contacto,
  type ScoreDetalle,
} from "../api";

const campo =
  "h-10 w-full border border-solid border-[#e2e8f0] bg-white px-3 font-['Outfit'] text-[14px] text-[#0f172a] outline-none";

const nombres: Record<string, string> = {
  inasistencia: "Inasistencia",
  pago: "Pago",
  frecuencia: "Frecuencia",
};

export default function SeguimientoSocio({ socioId }: { socioId: number }) {
  const [score, setScore] = useState<ScoreDetalle | null>(null);
  const [contactos, setContactos] = useState<Contacto[]>([]);
  const [texto, setTexto] = useState("");
  const [canal, setCanal] = useState("whatsapp");
  const [respondio, setRespondio] = useState(false);
  const [observacion, setObservacion] = useState("");
  const [aviso, setAviso] = useState("");
  const [error, setError] = useState("");

  async function cargar() {
    const [detalle, historial] = await Promise.all([
      api<ScoreDetalle>(`/socios/${socioId}/score`),
      api<Contacto[]>(`/socios/${socioId}/contactos`),
    ]);
    setScore(detalle);
    setTexto(detalle.mensaje?.texto ?? "");
    setContactos(historial);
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

  async function registrar(event: FormEvent) {
    event.preventDefault();
    setAviso("");
    try {
      await api(`/socios/${socioId}/contactos`, {
        method: "POST",
        body: JSON.stringify({ canal, respondio, observacion }),
      });
      setObservacion("");
      setRespondio(false);
      setAviso("Contacto registrado.");
      await cargar();
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "No se pudo registrar");
    }
  }

  if (!score && !error) return <span className="font-['Outfit'] text-[14px] text-[#64748b]">Cargando score...</span>;
  if (!score) return <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span>;

  return (
    <div className="flex flex-col gap-4">
      {score.factores.map((factor) => (
        <div key={factor.factor} className="flex items-start justify-between gap-4">
          <div className="flex min-w-0 flex-col">
            <span className="font-['Outfit'] text-[12px] font-[600] uppercase text-[#94a3b8]">
              {nombres[factor.factor] ?? factor.factor}
            </span>
            <span className="font-['Outfit'] text-[14px] text-[#334155]">{factor.detalle || "—"}</span>
          </div>
          <span className="font-['Outfit'] text-[14px] font-[700] text-[#0f172a]">{factor.aporte}</span>
        </div>
      ))}
      {score.categoria === "En riesgo" ? (
        <form onSubmit={guardarMensaje} className="flex flex-col gap-3 border-t border-solid border-[#e2e8f0] pt-4">
          <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">Mensaje de reactivación</span>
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
      <form onSubmit={registrar} className="flex flex-col gap-3 border-t border-solid border-[#e2e8f0] pt-4">
        <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">Registrar contacto</span>
        <div className="grid grid-cols-2 gap-3 mobile:grid-cols-1">
          <select value={canal} onChange={(event) => setCanal(event.target.value)} className={campo}>
            <option value="whatsapp">WhatsApp</option>
            <option value="telefono">Teléfono</option>
            <option value="email">Email</option>
            <option value="otro">Otro</option>
          </select>
          <label className="flex h-10 items-center gap-2 font-['Outfit'] text-[14px] text-[#334155]">
            <input type="checkbox" checked={respondio} onChange={(event) => setRespondio(event.target.checked)} />
            Respondió
          </label>
        </div>
        <input value={observacion} onChange={(event) => setObservacion(event.target.value)} placeholder="Observación" className={campo} />
        <button type="submit" className="h-9 w-fit bg-[#0a0a0a] px-3 font-['Outfit'] text-[13px] font-[600] text-white">
          Registrar
        </button>
      </form>
      {contactos.map((contacto) => (
        <div key={contacto.id} className="flex flex-col border-t border-solid border-[#f1f5f9] pt-3">
          <span className="font-['Outfit'] text-[13px] font-[600] text-[#0f172a]">
            {fechaHora(contacto.fecha)} · {contacto.canal} · {contacto.respondio ? "respondió" : "sin respuesta"}
          </span>
          <span className="font-['Outfit'] text-[13px] text-[#64748b]">
            {contacto.usuario}{contacto.observacion ? ` · ${contacto.observacion}` : ""}
          </span>
        </div>
      ))}
      {aviso ? <span className="font-['Outfit'] text-[13px] text-[#15803d]">{aviso}</span> : null}
      {error ? <span className="font-['Outfit'] text-[13px] text-[#b91c1c]">{error}</span> : null}
    </div>
  );
}
