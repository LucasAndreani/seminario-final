import { Link } from "react-router-dom";
import MobileAppHeader from "../components/MobileAppHeader";
import MobileBottomNav from "../components/MobileBottomNav";

function FichaSocioMobile2() {
  return (
    <div
      className="flex h-full w-full flex-col items-center bg-[#e2e8f0]"
      data-node-id="d9ad31eb"
    >
      <div
        className="flex w-full grow shrink-0 basis-0 flex-col bg-[#f4f5f7] max-w-[420px] items-stretch"
        data-node-id="fe50e911"
      >
        <MobileAppHeader />
        <div
          className="flex w-full grow shrink-0 basis-0 flex-col gap-4 px-4 pt-5 pb-24 items-stretch overflow-y-auto"
          data-node-id="04f8f4ca"
        >
          <Link
            to="/mobile/socios"
            className="font-['Outfit'] text-[13px] font-[500] leading-[18px] text-[#64748b]"
          >
            ← Socios
          </Link>
          <div
            className="flex w-full items-start gap-3 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5"
            data-node-id="8a6b0aca"
          >
            <div
              className="flex h-14 w-14 flex-none items-center justify-center rounded-[9999px] bg-[#f59e0b]"
              data-node-id="2e7f58a1"
            >
              <span
                className="font-['Outfit'] text-[20px] font-[700] leading-[28px] text-[#ffffff]"
                data-node-id="20c2c5b3"
              >
                JP
              </span>
            </div>
            <div className="flex min-w-0 flex-1 items-start justify-between gap-3">
              <div className="flex flex-col items-start gap-1.5">
                <span className="font-['Outfit'] text-[18px] font-[700] leading-[24px] text-[#1e293b]">
                  Juan Pérez
                </span>
                <div className="flex items-center justify-center rounded-[9999px] bg-[#fef3c7] px-3 py-1">
                  <span className="font-['Outfit'] text-[12px] font-[600] leading-[18px] text-[#d97706]">
                    En riesgo
                  </span>
                </div>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[18px] text-[#64748b]">
                  Socio desde Enero 2024
                </span>
              </div>
              <div className="flex flex-none flex-col items-end gap-0.5">
                <span className="font-['Outfit'] text-[11px] font-[500] leading-[14px] text-[#94a3b8]">
                  PAGOS AL DÍA
                </span>
                <span className="font-['Outfit'] text-[14px] font-[600] leading-[20px] text-[#15803d]">
                  Sí
                </span>
              </div>
            </div>
          </div>
          <div
            className="flex w-full flex-col items-start gap-4 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5"
            data-node-id="d0d024a4"
          >
            <span
              className="font-['Outfit'] text-[15px] font-[600] leading-[22px] text-[#1e293b]"
              data-node-id="3b75fb4c"
            >
              Datos de Contacto
            </span>
            <div
              className="flex w-full flex-col items-start gap-3.5"
              data-node-id="1fa848f9"
            >
              <div
                className="flex w-full items-center gap-3"
                data-node-id="d77c1a9c"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#94a3b8] h-4 w-4 flex-none"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="93af20a0"
                >
                  <path
                    d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="m22 6-10 7L2 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  className="font-['Outfit'] text-[14px] font-[400] leading-[21px] text-[#475569]"
                  data-node-id="7ea9aac2"
                >
                  juan.perez@email.com
                </span>
              </div>
              <div
                className="flex w-full items-center gap-3"
                data-node-id="8cc66062"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#94a3b8] h-4 w-4 flex-none"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="a127be36"
                >
                  <path
                    d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.8 12.8 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.8 12.8 0 0 0 2.81.7A2 2 0 0 1 22 16.92"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  className="font-['Outfit'] text-[14px] font-[400] leading-[21px] text-[#475569]"
                  data-node-id="266bba9b"
                >
                  +54 11 5678-9012
                </span>
              </div>
              <div
                className="flex w-full items-center gap-3"
                data-node-id="cd2ec582"
              >
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#94a3b8] h-4 w-4 flex-none"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                  data-node-id="cb4bf688"
                >
                  <path
                    d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <ellipse
                    cx="12"
                    cy="10"
                    rx="3"
                    ry="3"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  className="font-['Outfit'] text-[14px] font-[400] leading-[21px] text-[#475569]"
                  data-node-id="6e9d54ae"
                >
                  Av. Corrientes 1234, CABA
                </span>
              </div>
            </div>
          </div>
          <div
            className="flex w-full flex-col items-start gap-4 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5"
            data-node-id="fc0d73bb"
          >
            <span
              className="font-['Outfit'] text-[15px] font-[600] leading-[22px] text-[#1e293b]"
              data-node-id="c7084df0"
            >
              Membresía
            </span>
            <div
              className="flex w-full items-center justify-between border-b border-solid border-[#f1f5f9] pb-3"
              data-node-id="9683d0e7"
            >
              <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#94a3b8]">
                Tipo de plan
              </span>
              <span className="font-['Outfit'] text-[14px] font-[600] leading-[21px] text-[#1e293b]">
                Premium Mensual
              </span>
            </div>
            <div className="flex w-full items-center justify-between border-b border-solid border-[#f1f5f9] pb-3">
              <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#94a3b8]">
                Vencimiento
              </span>
              <span className="font-['Outfit'] text-[14px] font-[600] leading-[21px] text-[#d97706]">
                15 Jul 2026
              </span>
            </div>
            <div className="flex w-full items-center justify-between border-b border-solid border-[#f1f5f9] pb-3">
              <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#94a3b8]">
                Cuota mensual
              </span>
              <span className="font-['Outfit'] text-[14px] font-[600] leading-[21px] text-[#1e293b]">
                $40.000
              </span>
            </div>
            <div className="flex w-full items-center justify-between">
              <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#94a3b8]">
                Último pago
              </span>
              <span className="font-['Outfit'] text-[14px] font-[600] leading-[21px] text-[#1e293b]">
                1 Jun 2026
              </span>
            </div>
          </div>
          <div
            className="flex w-full flex-col items-start gap-4 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5"
            data-node-id="5089599d"
          >
            <div className="flex w-full items-center justify-between">
              <span className="font-['Outfit'] text-[15px] font-[600] leading-[22px] text-[#1e293b]">
                Health Score
              </span>
              <span className="font-['Outfit'] text-[18px] font-[700] leading-[24px] text-[#b91c1c]">
                8/10
              </span>
            </div>
            <div className="flex w-full flex-col items-start gap-3.5">
              <div className="flex w-full flex-col items-start gap-1.5">
                <div className="flex w-full items-center justify-between">
                  <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#475569]">
                    Frecuencia de asistencia
                  </span>
                  <span className="font-['Outfit'] text-[13px] font-[600] leading-[19px] text-[#ef4444]">
                    Bajo
                  </span>
                </div>
                <div className="flex h-2 w-full flex-none items-start rounded-[9999px] bg-[#f1f5f9]">
                  <div className="flex h-2 items-start rounded-[9999px] bg-[#ef4444] w-[25%]" />
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-1.5">
                <div className="flex w-full items-center justify-between">
                  <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#475569]">
                    Regularidad semanal
                  </span>
                  <span className="font-['Outfit'] text-[13px] font-[600] leading-[19px] text-[#f59e0b]">
                    Medio
                  </span>
                </div>
                <div className="flex h-2 w-full flex-none items-start rounded-[9999px] bg-[#f1f5f9]">
                  <div className="flex h-2 items-start rounded-[9999px] bg-[#f59e0b] w-[45%]" />
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-1.5">
                <div className="flex w-full items-center justify-between">
                  <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#475569]">
                    Tendencia 30 días
                  </span>
                  <span className="font-['Outfit'] text-[13px] font-[600] leading-[19px] text-[#ef4444]">
                    Negativa
                  </span>
                </div>
                <div className="flex h-2 w-full flex-none items-start rounded-[9999px] bg-[#f1f5f9]">
                  <div className="flex h-2 items-start rounded-[9999px] bg-[#ef4444] w-[20%]" />
                </div>
              </div>
            </div>
            <div className="flex w-full items-start gap-2.5 rounded-none bg-[#fff7ed] px-3.5 py-3.5">
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#d97706] h-4 w-4 flex-none mt-0.5"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
              >
                <ellipse
                  cx="12"
                  cy="12"
                  rx="10"
                  ry="10"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 8v4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 16h.01"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-['Outfit'] text-[13px] font-[400] leading-[20px] text-[#92400e]">
                Juan redujo su frecuencia de 4x a 1x por semana. No asiste
                hace 12 días. Alto riesgo de abandono.
              </span>
            </div>
          </div>
          <div className="flex w-full flex-col items-start gap-4 rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-5 py-5">
            <div className="flex w-full items-center gap-3">
              <div className="flex h-9 w-9 flex-none items-center justify-center rounded-none bg-[#f0fdf4]">
                <svg
                  className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#22c55e] h-5 w-5"
                  width="1em"
                  height="1em"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <span className="font-['Outfit'] text-[15px] font-[600] leading-[22px] text-[#1e293b]">
                Asistente de Reactivación
              </span>
            </div>
            <div className="flex w-full items-center gap-2 rounded-none bg-[#f5f5f5] px-3 py-2">
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#dc2626] h-4 w-4 flex-none"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
              >
                <path
                  d="M13 2 3 14h9l-1 8 10-12h-9z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="font-['Outfit'] text-[12px] font-[500] leading-[18px] text-[#b91c1c]">
                Mensaje sugerido por IA según el perfil
              </span>
            </div>
            <div className="flex w-full flex-col items-start gap-2 rounded-none border border-solid border-[#e2e8f0] bg-[#f8fafc] px-4 py-4">
              <span className="font-['Outfit'] text-[14px] font-[400] leading-[22px] text-[#334155]">
                ¡Hola Juan! Soy Laura de GymMaximum. Noté que no te vimos
                hace 12 días y quería saber cómo estás.
              </span>
              <span className="font-['Outfit'] text-[14px] font-[400] leading-[22px] text-[#334155]">
                Esta semana arrancamos un nuevo ciclo de clases funcionales con
                horarios más flexibles. ¿Te gustaría reservar un lugar?
              </span>
            </div>
            <div className="flex w-full items-center justify-center gap-2.5 rounded-none bg-[#22c55e] px-5 py-3">
              <svg
                className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#ffffff] h-5 w-5"
                width="1em"
                height="1em"
                viewBox="0 0 24 24"
              >
                <path
                  d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884"
                  fill="currentColor"
                />
              </svg>
              <span className="font-['Outfit'] text-[14px] font-[600] leading-[21px] text-[#ffffff]">
                Copiar y Enviar por WhatsApp
              </span>
            </div>
            <div className="flex w-full items-center justify-center rounded-none border border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-2.5">
              <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#475569]">
                Regenerar mensaje
              </span>
            </div>
          </div>
          <div className="flex w-full flex-col items-start gap-4">
            <span className="font-['Outfit'] text-[15px] font-[600] leading-[22px] text-[#1e293b]">
              Últimas Actividades
            </span>
            <div className="flex w-full flex-col items-start">
              <div className="flex w-full items-start gap-3 border-b border-solid border-[#f1f5f9] py-3">
                <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#fef2f2]">
                  <svg
                    className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#ef4444] h-4 w-4"
                    width="1em"
                    height="1em"
                    viewBox="0 0 24 24"
                  >
                    <ellipse
                      cx="12"
                      cy="12"
                      rx="10"
                      ry="10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="m15 9-6 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="m9 9 6 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#1e293b]">
                    Sin check-in registrado
                  </span>
                  <span className="font-['Outfit'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                    12 días sin actividad
                  </span>
                </div>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                  20 Jun
                </span>
              </div>
              <div className="flex w-full items-start gap-3 border-b border-solid border-[#f1f5f9] py-3">
                <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#f0fdf4]">
                  <svg
                    className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#22c55e] h-4 w-4"
                    width="1em"
                    height="1em"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20 6 9 17l-5-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#1e293b]">
                    Check-in Musculación
                  </span>
                  <span className="font-['Outfit'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                    Ingreso a las 18:30
                  </span>
                </div>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                  20 Jun
                </span>
              </div>
              <div className="flex w-full items-start gap-3 border-b border-solid border-[#f1f5f9] py-3">
                <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#f0fdf4]">
                  <svg
                    className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#22c55e] h-4 w-4"
                    width="1em"
                    height="1em"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M20 6 9 17l-5-5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#1e293b]">
                    Clase Funcional
                  </span>
                  <span className="font-['Outfit'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                    Asistencia confirmada
                  </span>
                </div>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                  14 Jun
                </span>
              </div>
              <div className="flex w-full items-start gap-3 py-3">
                <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#f5f5f5]">
                  <svg
                    className="font-['Outfit'] text-[14px] font-[400] leading-[20px] text-[#dc2626] h-4 w-4"
                    width="1em"
                    height="1em"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M12 1v22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="flex grow shrink-0 basis-0 flex-col items-start gap-0.5">
                  <span className="font-['Outfit'] text-[13px] font-[500] leading-[19px] text-[#1e293b]">
                    Pago cuota Junio
                  </span>
                  <span className="font-['Outfit'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                    Débito automático procesado
                  </span>
                </div>
                <span className="font-['Outfit'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                  1 Jun
                </span>
              </div>
            </div>
          </div>
        </div>
        <MobileBottomNav activeItem="socios" />
      </div>
    </div>
  );
}

export default FichaSocioMobile2;
