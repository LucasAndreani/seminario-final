import { useEffect, useState } from "react";
import { api, avisoRetencion, cambio, deSocios, detalleRetencion, entero, fecha, tasa, textoRetencion, type Metricas } from "../api";

function tono(valor: number | null) {
  if (valor === null || valor === 0) return "text-[#737373]";
  return valor < 0 ? "text-[#dc2626]" : "text-[#15803d]";
}

function colorCelda(valor: number, maximo: number) {
  if (valor <= 0 || maximo <= 0) return { fondo: "#f8fafc", texto: "#94a3b8" };
  const nivel = Math.min(5, Math.ceil((valor / maximo) * 5));
  const fondos = ["#fee2e2", "#fecaca", "#fca5a5", "#ef4444", "#b91c1c", "#7f1d1d"];
  return { fondo: fondos[nivel], texto: nivel >= 3 ? "#ffffff" : "#7f1d1d" };
}

export default function MapaMetricas({ compact = false }: { compact?: boolean }) {
  const [datos, setDatos] = useState<Metricas | null>(null);
  const [error, setError] = useState("");
  const [modo, setModo] = useState<"mes" | "semana" | "rango">("mes");
  const [desde, setDesde] = useState("");
  const [hasta, setHasta] = useState("");
  const [comparar, setComparar] = useState("mes");

  useEffect(() => {
    const path =
      modo === "semana"
        ? "/metricas?rango=semana"
        : modo === "rango" && desde && hasta
          ? `/metricas?desde=${desde}&hasta=${hasta}`
          : "/metricas?rango=mes";
    api<Metricas>(path)
      .then((respuesta) => {
        setDatos(respuesta);
        setError("");
      })
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, [modo, desde, hasta]);

  if (!datos) {
    return (
      <span className={`font-['Outfit'] text-[14px] ${error ? "text-[#b91c1c]" : "text-[#64748b]"}`}>
        {error || "Cargando métricas..."}
      </span>
    );
  }

  const referencia = modo === "mes" ? "mes anterior" : "período anterior";
  const maximo = Math.max(0, ...datos.celdas.flat());
  const comparacion = datos.retencion_comparaciones.find((item) => item.clave === comparar) ?? datos.retencion_comparaciones[0];
  const ventana = comparar === "anio" ? 13 : comparar === "seis" ? 7 : comparar === "tres" ? 4 : 6;
  const puntos = datos.retencion_meses.slice(-ventana);
  const conDatos = puntos.some((punto) => punto.tasa !== null);
  const aviso = avisoRetencion(datos.retencion, comparacion);
  const cuenta = deSocios(datos.retencion_socios, datos.retencion_total);
  const lectura = textoRetencion(datos.retencion, datos.retencion_socios, datos.retencion_total, comparacion);

  return (
    <div className="flex w-full flex-col gap-6">
      {error ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span> : null}
      <div className="flex flex-col items-start gap-1">
        <span className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a] mobile:text-[20px]">
          Métricas
        </span>
        <span className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]">
          Análisis de rendimiento y actividad del gimnasio · {datos.periodo}
        </span>
      </div>
      <div className={`grid w-full border-y border-solid border-[#e2e8f0] py-4 ${compact ? "grid-cols-2 gap-x-4 gap-y-5" : "grid-cols-4 mobile:grid-cols-2 mobile:gap-x-4 mobile:gap-y-5"}`}>
        <Indicador compact={compact} etiqueta="Check-ins" valor={entero(datos.checkins)} detalle={cambio(datos.checkins_variacion, referencia)} tonoDetalle={tono(datos.checkins_variacion)} />
        <Indicador compact={compact} etiqueta="Retención" valor={tasa(datos.retencion)} detalle={[cuenta, detalleRetencion(comparacion)].filter(Boolean).join(" · ")} tonoDetalle={tono(comparacion?.variacion ?? null)} borde />
        <Indicador compact={compact} etiqueta="Ocupación pico" valor={tasa(datos.ocupacion_pico)} detalle={detalleOcupacion(datos, referencia)} tonoDetalle={tono(datos.ocupacion_variacion)} borde />
        <Indicador compact={compact} etiqueta="Socios al día" valor={entero(datos.socios_activos)} detalle={cambio(datos.socios_variacion, "fin del mes anterior")} tonoDetalle={tono(datos.socios_variacion)} borde />
      </div>
      <div className={`grid w-full items-start gap-6 ${compact ? "grid-cols-1" : "grid-cols-2 mobile:grid-cols-1"}`}>
        <div className="flex flex-col gap-5 border border-solid border-[#e2e8f0] bg-white px-6 py-6">
          <div className="flex flex-col items-start gap-1">
            <span className="font-['Outfit'] text-[16px] font-[600] text-[#0f172a]">Mapa de calor semanal</span>
            <span className="font-['Outfit'] text-[12px] text-[#64748b]">
              Check-ins del {fecha(datos.rango_desde)} al {fecha(datos.rango_hasta)}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" onClick={() => setModo("semana")} className={`h-8 px-3 font-['Outfit'] text-[12px] font-[600] ${modo === "semana" ? "bg-[#0a0a0a] text-white" : "border border-solid border-[#e2e8f0]"}`}>
              Última semana
            </button>
            <button type="button" onClick={() => setModo("mes")} className={`h-8 px-3 font-['Outfit'] text-[12px] font-[600] ${modo === "mes" ? "bg-[#0a0a0a] text-white" : "border border-solid border-[#e2e8f0]"}`}>
              Último mes
            </button>
            <input type="date" value={desde} onChange={(event) => { setDesde(event.target.value); setModo("rango"); }} className="h-8 border border-solid border-[#e2e8f0] px-2 font-['Outfit'] text-[12px]" />
            <input type="date" value={hasta} onChange={(event) => { setHasta(event.target.value); setModo("rango"); }} className="h-8 border border-solid border-[#e2e8f0] px-2 font-['Outfit'] text-[12px]" />
          </div>
          <div className="flex w-full flex-col gap-2 overflow-x-auto">
            <div className="flex items-center gap-1.5">
              <div className="w-12 flex-none" />
              {datos.dias.map((dia) => (
                <span key={dia} className="min-w-[28px] flex-1 text-center font-['Outfit'] text-[12px] font-[500] text-[#64748b]">
                  {dia}
                </span>
              ))}
            </div>
            {datos.horas.map((hora, fila) => (
              <div key={hora} className="flex items-center gap-1.5">
                <span className="w-12 flex-none font-['Outfit'] text-[12px] text-[#94a3b8]">{hora}</span>
                {datos.celdas[fila].map((valor, columna) => {
                  const tinta = colorCelda(valor, maximo);
                  return (
                    <div
                      key={`${hora}-${datos.dias[columna]}`}
                      title={`${datos.dias[columna]} ${hora}: ${valor}`}
                      className="flex h-7 min-w-[28px] flex-1 items-center justify-center"
                      style={{ backgroundColor: tinta.fondo }}
                    >
                      <span className="font-['Outfit'] text-[11px] font-[600]" style={{ color: tinta.texto }}>
                        {valor > 0 ? valor : ""}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <span className="font-['Outfit'] text-[12px] text-[#94a3b8]">Menos</span>
            {["#fee2e2", "#fca5a5", "#ef4444", "#b91c1c", "#7f1d1d"].map((color) => (
              <div key={color} className="h-3 w-3" style={{ backgroundColor: color }} />
            ))}
            <span className="font-['Outfit'] text-[12px] text-[#94a3b8]">Más</span>
          </div>
        </div>
        <div className="flex flex-col gap-5 border border-solid border-[#e2e8f0] bg-white px-6 py-6">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col items-start gap-1">
              <span className="font-['Outfit'] text-[16px] font-[600] text-[#0f172a]">Tasa de retención mensual</span>
              <span className="font-['Outfit'] text-[12px] text-[#64748b]">
                El 100% de cada mes son los socios que estaban al día cuando empezó ese mes. El porcentaje es cuántos de esos siguen al día.
              </span>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {datos.retencion_comparaciones.map((opcion) => (
              <button
                key={opcion.clave}
                type="button"
                onClick={() => setComparar(opcion.clave)}
                className={`h-8 px-3 font-['Outfit'] text-[12px] font-[600] ${comparar === opcion.clave ? "bg-[#0a0a0a] text-white" : "border border-solid border-[#e2e8f0]"}`}
              >
                {opcion.etiqueta}
              </button>
            ))}
          </div>
          {conDatos ? <Grafico puntos={puntos} /> : (
            <span className="font-['Outfit'] text-[14px] text-[#64748b]">
              La retención aparece cuando ya había socios al día al empezar el mes.
            </span>
          )}
          {lectura ? (
            <div className={`px-3 py-2 font-['Outfit'] text-[12px] font-[500] ${aviso ? "bg-[#fef2f2] text-[#b91c1c]" : "bg-[#f8fafc] text-[#334155]"}`}>
              {lectura}
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function detalleOcupacion(datos: Metricas, referencia: string) {
  if (datos.ocupacion_cantidad === null || datos.ocupacion_cuando === null) return "sin check-ins en el período";
  return `${entero(datos.ocupacion_cantidad)} de ${entero(datos.ocupacion_capacidad)} · ${datos.ocupacion_cuando} · ${cambio(datos.ocupacion_variacion, referencia)}`;
}

function Indicador({
  etiqueta,
  valor,
  detalle,
  tonoDetalle,
  borde = false,
  compact = false,
}: {
  etiqueta: string;
  valor: string;
  detalle: string;
  tonoDetalle: string;
  borde?: boolean;
  compact?: boolean;
}) {
  const marco = compact
    ? ""
    : `px-6 first:pl-0 last:pr-0 mobile:px-0 ${borde ? "border-l border-solid border-[#e2e8f0] mobile:border-l-0" : ""}`;
  return (
    <div className={`flex flex-col items-start gap-1 ${marco}`}>
      <span className="font-['Outfit'] text-[12px] font-[500] text-[#64748b]">{etiqueta}</span>
      <span className="font-['Outfit'] text-[30px] font-[700] leading-[36px] tracking-[-0.03em] text-[#0a0a0a]">{valor}</span>
      <span className={`font-['Outfit'] text-[12px] font-[500] ${tonoDetalle}`}>{detalle}</span>
    </div>
  );
}

function Grafico({ puntos }: { puntos: { corto: string; tasa: number | null }[] }) {
  const ancho = 600;
  const alto = 260;
  const xs = puntos.map((_, indice) => 50 + (puntos.length === 1 ? 260 : (indice * 520) / (puntos.length - 1)));
  const yDe = (valor: number) => 220 - (valor / 100) * 200;
  let trazo = "";
  const marcas: { x: number; y: number }[] = [];
  puntos.forEach((punto, indice) => {
    if (punto.tasa === null) {
      trazo = trazo.trimEnd() + " ";
      return;
    }
    const x = xs[indice];
    const y = yDe(punto.tasa);
    const previo = indice > 0 && puntos[indice - 1].tasa !== null;
    trazo += `${previo ? "L" : "M"}${x} ${y} `;
    marcas.push({ x, y });
  });

  return (
    <div className="flex w-full flex-col gap-3">
      <svg viewBox={`0 0 ${ancho} ${alto}`} className="h-[200px] w-full">
        {[20, 70, 120, 170, 220].map((y) => (
          <path key={y} d={`M50 ${y} L570 ${y}`} stroke={y === 220 ? "#e2e8f0" : "#f1f5f9"} strokeWidth="1" />
        ))}
        {trazo.trim() ? <path d={trazo} fill="none" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /> : null}
        {marcas.map((marca) => (
          <ellipse key={`${marca.x}-${marca.y}`} cx={marca.x} cy={marca.y} rx="5" ry="5" fill="#0a0a0a" stroke="#ffffff" strokeWidth="2" />
        ))}
      </svg>
      <div className="flex items-center justify-between px-4">
        {puntos.map((punto) => (
          <span key={punto.corto} className="font-['Outfit'] text-[12px] text-[#64748b]">
            {punto.corto}
          </span>
        ))}
      </div>
    </div>
  );
}
