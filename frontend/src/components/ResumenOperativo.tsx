import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, cambio, deSocios, detalleRetencion, entero, pesos, tasa, type Dashboard } from "../api";

function tono(valor: number | null, alzaEsMala = false) {
  if (valor === null || valor === 0) return "text-[#737373]";
  const mala = alzaEsMala ? valor > 0 : valor < 0;
  return mala ? "text-[#dc2626]" : "text-[#15803d]";
}

function colorScore(score: number) {
  if (score >= 7) return "text-[#b91c1c]";
  if (score >= 6) return "text-[#b45309]";
  return "text-[#15803d]";
}

export default function ResumenOperativo({
  compact = false,
  rutaSocio = (id: number) => `/socios/${id}`,
  rutaAlta = "/socios",
  rutaListado = "/socios",
}: {
  compact?: boolean;
  rutaSocio?: (id: number) => string;
  rutaAlta?: string;
  rutaListado?: string;
}) {
  const [datos, setDatos] = useState<Dashboard | null>(null);
  const [error, setError] = useState("");
  const [comparar, setComparar] = useState("mes");

  useEffect(() => {
    api<Dashboard>("/dashboard")
      .then(setDatos)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, []);

  if (!datos && !error) {
    return <span className="font-['Outfit'] text-[14px] text-[#64748b]">Cargando dashboard...</span>;
  }
  if (error || !datos) {
    return <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span>;
  }

  const comparacion = datos.retencion_comparaciones.find((item) => item.clave === comparar) ?? datos.retencion_comparaciones[0];
  const cobraron =
    datos.ingresos.socios_cobrados === 1
      ? "1 socio pagó"
      : `${entero(datos.ingresos.socios_cobrados)} socios pagaron`;
  const deben =
    datos.ingresos.socios_pendientes === 1
      ? "1 socio debe"
      : `${entero(datos.ingresos.socios_pendientes)} socios deben`;

  return (
    <div className="flex w-full flex-col gap-6">
      <div className="flex w-full flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col items-start gap-1">
          <span className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a] mobile:text-[20px]">
            Dashboard
          </span>
          <span className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]">
            Resumen general · {datos.periodo}
          </span>
        </div>
        <div className={`flex items-center gap-6 ${compact ? "w-full justify-between" : ""}`}>
          <div className="flex flex-col items-end gap-1">
            <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">Retención</span>
            <span className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#94a3b8]">de los que ya estaban</span>
            <div className="flex items-baseline gap-2">
              <span className="font-['Outfit'] text-[18px] font-[700] leading-[24px] text-[#0f172a]">
                {tasa(datos.retencion)}
              </span>
              <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#334155]">
                {deSocios(datos.retencion_socios, datos.retencion_total)}
              </span>
            </div>
            <span className={`max-w-xs text-right font-['Outfit'] text-[12px] font-[500] leading-[16px] ${tono(comparacion?.variacion ?? null)}`}>
              {detalleRetencion(comparacion)}
            </span>
            <div className="flex flex-wrap justify-end gap-1">
              {datos.retencion_comparaciones.map((opcion) => (
                <button
                  key={opcion.clave}
                  type="button"
                  onClick={() => setComparar(opcion.clave)}
                  className={`h-7 px-2 font-['Outfit'] text-[11px] font-[600] ${comparar === opcion.clave ? "bg-[#0a0a0a] text-white" : "border border-solid border-[#e2e8f0] bg-white text-[#334155]"}`}
                >
                  {opcion.etiqueta}
                </button>
              ))}
            </div>
          </div>
          <Link to={rutaAlta} className="flex items-center gap-2 bg-[#0a0a0a] px-4 py-2 hover:bg-[#262626]">
            <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-white">Nuevo socio</span>
          </Link>
        </div>
      </div>

      <div className={`grid w-full border-y border-solid border-[#e2e8f0] py-4 ${compact ? "grid-cols-2" : "grid-cols-4 mobile:grid-cols-2"}`}>
        <Indicador to={`${rutaListado}?estado=Activo`} etiqueta="Activos" valor={entero(datos.activos)} detalle={cambio(datos.activos_variacion)} tonoDetalle={tono(datos.activos_variacion)} />
        <Indicador to={`${rutaListado}?segmento=En%20riesgo`} etiqueta="En riesgo" valor={entero(datos.en_riesgo)} detalle="Requieren seguimiento" borde />
        <Indicador to={`${rutaListado}?estado=Inactivo`} etiqueta="Inactivos" valor={entero(datos.inactivos)} detalle={cambio(datos.inactivos_variacion)} tonoDetalle={tono(datos.inactivos_variacion, true)} borde valorClase="text-[#475569]" />
        <Indicador to={`${rutaListado}?estado=Vencido`} etiqueta="Vencidos" valor={entero(datos.vencidos)} detalle={`${pesos(datos.monto_vencido)} pendientes`} tonoDetalle="text-[#dc2626]" borde valorClase="text-[#dc2626]" />
      </div>

      <div className={`flex w-full items-start gap-6 ${compact ? "flex-col" : "mobile:flex-col"}`}>
        <div className="flex grow flex-col gap-6 border border-solid border-[#e2e8f0] bg-white px-6 py-6">
          <div className="flex w-full items-start justify-between gap-4">
            <div className="flex flex-col items-start gap-1">
              <span className="font-['Outfit'] text-[18px] font-[700] leading-[28px] text-[#0f172a]">
                Ingresos proyectados del mes
              </span>
              <span className="font-['Outfit'] text-[14px] font-[500] leading-[20px] text-[#64748b]">
                Membresías que vencen este mes o ya vencieron, según la renovación de los últimos 3 meses
              </span>
            </div>
            <span className="font-['Outfit'] text-[24px] font-[700] leading-[32px] text-[#0f172a]">
              {datos.ingresos.proyectado ? pesos(datos.ingresos.proyectado) : "—"}
            </span>
          </div>
          {datos.ingresos.aviso ? (
            <span className="font-['Outfit'] text-[14px] font-[500] text-[#b45309]">{datos.ingresos.aviso}</span>
          ) : null}
          <div className="flex w-full flex-col gap-3">
            <div className="h-1.5 w-full bg-[#e5e5e5]">
              <div className="h-full bg-[#15803d]" style={{ width: `${Math.min(100, datos.ingresos.porcentaje)}%` }} />
            </div>
            <Fila monto={pesos(datos.ingresos.cobrado)} titulo="Cobrado" detalle={cobraron} />
            <Fila monto={pesos(datos.ingresos.pendiente)} titulo="Pendiente" detalle={deben} />
          </div>
          <div className="flex w-full flex-col gap-3 border-t border-solid border-[#e2e8f0] pt-5">
            {datos.ingresos.por_plan.length === 0 ? (
              <span className="font-['Outfit'] text-[14px] text-[#64748b]">Todavía no hay planes con socios activos.</span>
            ) : (
              datos.ingresos.por_plan.map((plan) => (
                <div key={plan.nombre} className="flex w-full items-center justify-between gap-4">
                  <span className="font-['Outfit'] text-[14px] font-[500] text-[#334155]">{plan.nombre}</span>
                  <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{pesos(plan.importe)}</span>
                </div>
              ))
            )}
          </div>
        </div>

        <div className={`flex flex-none flex-col ${compact ? "w-full" : "w-96 mobile:w-full"}`}>
          <div className="flex items-baseline justify-between pb-2">
            <span className="font-['Outfit'] text-[18px] font-[700] leading-[28px] text-[#0f172a]">Alertas de riesgo</span>
            <span className="font-['Outfit'] text-[12px] font-[500] text-[#737373]">
              {datos.alertas.length === 1 ? "1 alerta" : `${datos.alertas.length} alertas`}
            </span>
          </div>
          {datos.alertas.length === 0 ? (
            <span className="border-b border-solid border-[#e2e8f0] py-4 font-['Outfit'] text-[14px] text-[#64748b]">
              No hay socios en riesgo.
            </span>
          ) : (
            datos.alertas.map((alerta) => (
              <Link
                key={alerta.socio_id}
                to={rutaSocio(alerta.socio_id)}
                className="flex items-center gap-4 border-b border-solid border-[#f1f5f9] py-3.5 hover:bg-[#f8fafc]"
              >
                <div className="flex min-w-0 flex-1 flex-col">
                  <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{alerta.nombre}</span>
                  <span className="font-['Outfit'] text-[12px] text-[#64748b]">{alerta.detalle}</span>
                </div>
                <span className={`w-12 flex-none text-right font-['Outfit'] text-[14px] font-[700] tabular-nums ${colorScore(alerta.score)}`}>
                  {alerta.score}/10
                </span>
              </Link>
            ))
          )}
          <Link to={rutaListado} className="pt-3 font-['Outfit'] text-[14px] font-[600] text-[#0a0a0a]">
            Ver socios
          </Link>
        </div>
      </div>
    </div>
  );
}

function Indicador({
  etiqueta,
  valor,
  detalle,
  tonoDetalle = "text-[#737373]",
  valorClase = "text-[#0a0a0a]",
  borde = false,
  to,
}: {
  etiqueta: string;
  valor: string;
  detalle: string;
  tonoDetalle?: string;
  valorClase?: string;
  borde?: boolean;
  to?: string;
}) {
  const cuerpo = (
    <div className={`flex flex-col items-start gap-1 px-6 first:pl-0 last:pr-0 mobile:px-0 ${borde ? "border-l border-solid border-[#e2e8f0] mobile:border-l-0" : ""}`}>
      <span className="font-['Outfit'] text-[12px] font-[500] leading-[16px] text-[#64748b]">{etiqueta}</span>
      <span className={`font-['Outfit'] text-[30px] font-[700] leading-[36px] tracking-[-0.03em] ${valorClase}`}>{valor}</span>
      <span className={`font-['Outfit'] text-[12px] font-[500] leading-[16px] ${tonoDetalle}`}>{detalle}</span>
    </div>
  );
  if (!to) return cuerpo;
  return <Link to={to} className="hover:bg-[#f8fafc]">{cuerpo}</Link>;
}

function Fila({ titulo, detalle, monto }: { titulo: string; detalle: string; monto: string }) {
  return (
    <div className="flex w-full items-center justify-between gap-4">
      <div className="flex flex-col items-start">
        <span className="font-['Outfit'] text-[14px] font-[500] text-[#737373]">{titulo}</span>
        <span className="font-['Outfit'] text-[12px] text-[#a3a3a3]">{detalle}</span>
      </div>
      <span className="font-['Outfit'] text-[14px] font-[600] tabular-nums text-[#0f172a]">{monto}</span>
    </div>
  );
}
