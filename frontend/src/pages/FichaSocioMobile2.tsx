import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router-dom";
import { actividadDe, api, claseActividad, clasePago, fecha, fechaHora, pagoDe, pesos, textoPago, vigente, type Asistencia, type Pago, type Socio, type TipoMembresia } from "../api";
import { EditarSocio, NuevoPago } from "../components/FormulariosSocio";
import MarcoMobile from "../components/MarcoMobile";
import SeguimientoSocio from "../components/SeguimientoSocio";

export default function FichaSocioMobile2() {
  const { id } = useParams();
  const [socio, setSocio] = useState<Socio | null>(null);
  const [pagos, setPagos] = useState<Pago[]>([]);
  const [asistencias, setAsistencias] = useState<Asistencia[]>([]);
  const [error, setError] = useState("");
  const [avisoAsistencia, setAvisoAsistencia] = useState("");
  const [marcaScore, setMarcaScore] = useState(0);
  const [todas, setTodas] = useState(false);
  const [tipos, setTipos] = useState<TipoMembresia[]>([]);
  const [editando, setEditando] = useState(false);
  const [avisoEdicion, setAvisoEdicion] = useState("");
  const [avisoPago, setAvisoPago] = useState("");

  function cargarFicha() {
    return Promise.all([
      api<Socio>(`/socios/${id}`),
      api<Pago[]>(`/socios/${id}/pagos`),
      api<TipoMembresia[]>("/tipos-membresia"),
    ]).then(([ficha, historial, planes]) => {
      setSocio(ficha);
      setPagos(historial);
      setTipos(planes.filter((plan) => plan.activa));
    });
  }

  useEffect(() => {
    cargarFicha().catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, [id]);

  useEffect(() => {
    api<Asistencia[]>(`/socios/${id}/asistencias`)
      .then(setAsistencias)
      .catch((caught) => setError(caught instanceof Error ? caught.message : "Error"));
  }, [id]);

  return (
    <MarcoMobile active="socios">
      <Link to="/mobile/socios" className="font-['Outfit'] text-[13px] font-[500] text-[#64748b]">
        ← Socios
      </Link>
      {error ? <span className="font-['Outfit'] text-[14px] text-[#b91c1c]">{error}</span> : null}
      {!socio && !error ? <span className="font-['Outfit'] text-[14px] text-[#64748b]">Cargando ficha...</span> : null}
      {socio ? (
        <>
          <div className="flex flex-col gap-1 border border-solid border-[#e2e8f0] bg-white px-5 py-5">
            <span className="font-['Outfit'] text-[20px] font-[700] text-[#0f172a]">
              {socio.nombre} {socio.apellido}
            </span>
            <span className={`font-['Outfit'] text-[13px] font-[600] ${clasePago(socio.estado_cuenta)}`}>
              {pagoDe(socio.estado_cuenta)} · socio desde {fecha(socio.fecha_alta)}
            </span>
            <span className="font-['Outfit'] text-[13px] text-[#64748b]">{socio.tipo_membresia_nombre}</span>
          </div>
          <Bloque titulo="Contacto">
            <Linea etiqueta="DNI" valor={socio.dni} />
            <Linea etiqueta="Teléfono" valor={socio.telefono ?? "—"} />
            <Linea etiqueta="Email" valor={socio.email ?? "—"} />
          </Bloque>
          <Bloque titulo="Membresía">
            <Linea etiqueta="Vencimiento" valor={fecha(socio.fecha_vencimiento)} />
            <Linea
              etiqueta="Situación"
              valor={vigente(socio.fecha_vencimiento) ? "Vigente" : "Vencida"}
              valorClase={vigente(socio.fecha_vencimiento) ? "text-[#15803d]" : "text-[#dc2626]"}
            />
          </Bloque>
          <Bloque titulo="Editar socio">
            {editando ? (
              <EditarSocio
                compact
                socio={socio}
                onGuardar={async (datos) => {
                  setAvisoEdicion("");
                  await api(`/socios/${socio.id}`, { method: "PATCH", body: JSON.stringify(datos) });
                  setEditando(false);
                  setMarcaScore((valor) => valor + 1);
                  await cargarFicha();
                }}
                onError={setAvisoEdicion}
              />
            ) : (
              <button
                type="button"
                onClick={() => setEditando(true)}
                className="h-10 w-fit border border-solid border-[#0a0a0a] px-4 font-['Outfit'] text-[13px] font-[600]"
              >
                Modificar datos
              </button>
            )}
            {avisoEdicion ? <span className="font-['Outfit'] text-[13px] text-[#b91c1c]">{avisoEdicion}</span> : null}
          </Bloque>
          <Bloque titulo="Asistencias">
            <button
              type="button"
              onClick={async () => {
                if (!socio) return;
                setAvisoAsistencia("");
                try {
                  await api("/asistencias", { method: "POST", body: JSON.stringify({ socio_id: socio.id }) });
                  setAsistencias(await api<Asistencia[]>(`/socios/${socio.id}/asistencias`));
                  setMarcaScore((valor) => valor + 1);
                  await cargarFicha();
                } catch (caught) {
                  setAvisoAsistencia(caught instanceof Error ? caught.message : "No se pudo registrar la asistencia");
                }
              }}
              className="h-10 w-fit bg-[#0a0a0a] px-4 font-['Outfit'] text-[14px] font-[600] text-white"
            >
              Registrar asistencia
            </button>
            {avisoAsistencia ? <span className="font-['Outfit'] text-[13px] text-[#b91c1c]">{avisoAsistencia}</span> : null}
            {asistencias.length === 0 ? (
              <span className="font-['Outfit'] text-[13px] text-[#64748b]">Todavía no hay ingresos.</span>
            ) : (
              (todas ? asistencias : asistencias.slice(0, 10)).map((ingreso) => (
                <span key={ingreso.id} className="font-['Outfit'] text-[13px] text-[#334155]">
                  {fecha(ingreso.fecha)} {ingreso.hora}
                </span>
              ))
            )}
            {asistencias.length > 10 ? (
              <button
                type="button"
                onClick={() => setTodas((valor) => !valor)}
                className="h-10 w-fit border border-solid border-[#0a0a0a] px-4 font-['Outfit'] text-[13px] font-[600]"
              >
                {todas ? "Ver las últimas 10" : `Ver las ${asistencias.length} asistencias`}
              </button>
            ) : null}
          </Bloque>
          <Bloque titulo="Pagos">
            <NuevoPago
              compact
              tipos={tipos}
              planId={socio.tipo_membresia_id}
              onCrear={async (datos) => {
                setAvisoPago("");
                await api(`/socios/${socio.id}/pagos`, { method: "POST", body: JSON.stringify(datos) });
                setMarcaScore((valor) => valor + 1);
                await cargarFicha();
              }}
              onError={setAvisoPago}
            />
            {avisoPago ? <span className="font-['Outfit'] text-[13px] text-[#b91c1c]">{avisoPago}</span> : null}
            {pagos.length === 0 ? (
              <span className="font-['Outfit'] text-[13px] text-[#64748b]">Todavía no hay pagos.</span>
            ) : (
              pagos.slice(0, 3).map((pago) => (
                <div key={pago.id} className="flex items-center justify-between gap-3">
                  <span className="font-['Outfit'] text-[13px] text-[#475569]">{textoPago(pago)}</span>
                  <span className="font-['Outfit'] text-[13px] font-[600] text-[#0f172a]">{pesos(pago.importe)}</span>
                </div>
              ))
            )}
            <Link
              to={`/mobile/socios/${socio.id}/pagos`}
              className="flex h-10 w-fit items-center border border-solid border-[#0a0a0a] px-4 font-['Outfit'] text-[13px] font-[600]"
            >
              Historial de pagos
            </Link>
          </Bloque>
          <Bloque titulo="Score">
            <div className="flex items-center justify-between gap-3">
              <Linea etiqueta="Valor" valor={socio.score === null ? "—" : `${socio.score}/10`} />
              {actividadDe(socio.score)?.detalle ? (
                <span className="max-w-[55%] text-right font-['Outfit'] text-[13px] text-[#475569]">
                  {actividadDe(socio.score)?.detalle}
                </span>
              ) : null}
            </div>
            <Linea
              etiqueta="Actividad"
              valor={actividadDe(socio.score)?.etiqueta ?? "—"}
              valorClase={claseActividad(actividadDe(socio.score)?.etiqueta ?? "")}
            />
            <Linea etiqueta="Último ingreso" valor={fechaHora(socio.ultima_asistencia)} />
            <SeguimientoSocio
              key={marcaScore}
              socioId={socio.id}
              mostrarFrecuencia={actividadDe(socio.score)?.etiqueta !== "Inactivo"}
            />
          </Bloque>
        </>
      ) : null}
    </MarcoMobile>
  );
}

function Bloque({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 border border-solid border-[#e2e8f0] bg-white px-5 py-4">
      <span className="font-['Outfit'] text-[14px] font-[600] text-[#0f172a]">{titulo}</span>
      {children}
    </div>
  );
}

function Linea({ etiqueta, valor, valorClase = "text-[#1e293b]" }: { etiqueta: string; valor: string; valorClase?: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="font-['Outfit'] text-[12px] uppercase text-[#94a3b8]">{etiqueta}</span>
      <span className={`font-['Outfit'] text-[14px] font-[600] ${valorClase}`}>{valor}</span>
    </div>
  );
}
