import { useEffect, useState } from "react";
import { api, cambio, entero, tasa, type Metricas } from "../api";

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

  useEffect(() => {
    api<Metricas>("/metricas")
      .then(setDatos)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, []);

  if (!datos && !error) {
    return <span className="font-['Outfit'] text-[14px] text-[#64748b]">Cargando métricas...</span>;
  }
  if (error || !datos) {
    return <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span>;
  }

  const maximo = Math.max(0, ...datos.celdas.flat());
  const conDatos = datos.retencion_meses.some((punto) => punto.tasa !== null);

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex flex-col items-start gap-1">
        <span className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a] mobile:text-[20px]">
          Métricas
        </span>
        <span className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]">
          Análisis de rendimiento y actividad del gimnasio · {datos.periodo}
        </span>
      </div>
      <div className={`grid w-full border-y border-solid border-[#e2e8f0] py-4 ${compact ? "grid-cols-2" : "grid-cols-4 mobile:grid-cols-2"}`}>
        <Indicador etiqueta="Check-ins" valor={entero(datos.checkins)} detalle={cambio(datos.checkins_variacion)} tonoDetalle={tono(datos.checkins_variacion)} />
        <Indicador etiqueta="Retención" valor={tasa(datos.retencion)} detalle={cambio(datos.retencion_variacion)} tonoDetalle={tono(datos.retencion_variacion)} borde />
        <Indicador etiqueta="Ocupación pico" valor={tasa(datos.ocupacion_pico)} detalle={cambio(datos.ocupacion_variacion)} tonoDetalle={tono(datos.ocupacion_variacion)} borde />
        <Indicador etiqueta="Socios activos" valor={entero(datos.socios_activos)} detalle={cambio(datos.socios_variacion)} tonoDetalle={tono(datos.socios_variacion)} borde />
      </div>
      <div className={`grid w-full items-start gap-6 ${compact ? "grid-cols-1" : "grid-cols-2 mobile:grid-cols-1"}`}>
        <div className="flex flex-col gap-5 border border-solid border-[#e2e8f0] bg-white px-6 py-6">
          <div className="flex flex-col items-start gap-1">
            <span className="font-['Outfit'] text-[16px] font-[600] text-[#0f172a]">Mapa de calor semanal</span>
            <span className="font-['Outfit'] text-[12px] text-[#64748b]">
              Check-ins de {datos.periodo.toLowerCase()} por día y franja
            </span>
          </div>
          <div className="flex w-full flex-col gap-2 overflow-x-auto">
            <div className="flex items-center gap-1.5">
              <div className="w-12 flex-none" />
              {datos.dias.map((dia) => (
                <span key={dia} className="min-w-[36px] flex-1 text-center font-['Outfit'] text-[12px] font-[500] text-[#64748b]">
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
                      className="flex h-7 min-w-[36px] flex-1 items-center justify-center"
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
                Último semestre · umbral de alerta {tasa(datos.umbral_retencion)}
              </span>
            </div>
            <span className="font-['Outfit'] text-[12px] font-[500] text-[#dc2626]">Alerta {tasa(datos.umbral_retencion)}</span>
          </div>
          {conDatos ? <Grafico puntos={datos.retencion_meses} umbral={datos.umbral_retencion} /> : (
            <span className="font-['Outfit'] text-[14px] text-[#64748b]">
              La retención aparece cuando ya había socios al empezar el mes.
            </span>
          )}
          {datos.meses_bajo_umbral.length > 0 ? (
            <div className="bg-[#fef2f2] px-3 py-2 font-['Outfit'] text-[12px] font-[500] text-[#b91c1c]">
              {datos.meses_bajo_umbral.join(" y ")} {datos.meses_bajo_umbral.length === 1 ? "quedó" : "quedaron"} bajo el umbral de retención del {tasa(datos.umbral_retencion)}.
            </div>
          ) : conDatos ? (
            <span className="font-['Outfit'] text-[12px] text-[#64748b]">Ningún mes del semestre quedó bajo el umbral.</span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

function Indicador({
  etiqueta,
  valor,
  detalle,
  tonoDetalle,
  borde = false,
}: {
  etiqueta: string;
  valor: string;
  detalle: string;
  tonoDetalle: string;
  borde?: boolean;
}) {
  return (
    <div className={`flex flex-col items-start gap-1 px-6 first:pl-0 last:pr-0 mobile:px-0 ${borde ? "border-l border-solid border-[#e2e8f0] mobile:border-l-0" : ""}`}>
      <span className="font-['Outfit'] text-[12px] font-[500] text-[#64748b]">{etiqueta}</span>
      <span className="font-['Outfit'] text-[30px] font-[700] leading-[36px] tracking-[-0.03em] text-[#0a0a0a]">{valor}</span>
      <span className={`font-['Outfit'] text-[12px] font-[500] ${tonoDetalle}`}>{detalle}</span>
    </div>
  );
}

function Grafico({
  puntos,
  umbral,
}: {
  puntos: { corto: string; tasa: number | null }[];
  umbral: number;
}) {
  const ancho = 600;
  const alto = 260;
  const xs = puntos.map((_, indice) => 50 + (puntos.length === 1 ? 260 : (indice * 520) / (puntos.length - 1)));
  const yDe = (valor: number) => 220 - (valor / 100) * 200;
  const yUmbral = yDe(umbral);
  let trazo = "";
  const marcas: { x: number; y: number; bajo: boolean }[] = [];
  puntos.forEach((punto, indice) => {
    if (punto.tasa === null) {
      trazo = trazo.trimEnd() + " ";
      return;
    }
    const x = xs[indice];
    const y = yDe(punto.tasa);
    const previo = indice > 0 && puntos[indice - 1].tasa !== null;
    trazo += `${previo ? "L" : "M"}${x} ${y} `;
    marcas.push({ x, y, bajo: punto.tasa < umbral });
  });

  return (
    <div className="flex w-full flex-col gap-3">
      <svg viewBox={`0 0 ${ancho} ${alto}`} className="h-[200px] w-full">
        {[20, 70, 120, 170, 220].map((y) => (
          <path key={y} d={`M50 ${y} L570 ${y}`} stroke={y === 220 ? "#e2e8f0" : "#f1f5f9"} strokeWidth="1" />
        ))}
        <path d={`M50 ${yUmbral} L570 ${yUmbral}`} stroke="#dc2626" strokeWidth="1.5" />
        {trazo.trim() ? <path d={trazo} fill="none" stroke="#0a0a0a" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /> : null}
        {marcas.map((marca) => (
          <ellipse key={`${marca.x}-${marca.y}`} cx={marca.x} cy={marca.y} rx="5" ry="5" fill={marca.bajo ? "#dc2626" : "#0a0a0a"} stroke="#ffffff" strokeWidth="2" />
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
