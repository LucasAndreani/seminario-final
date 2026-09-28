import DesktopSidebar from "../components/DesktopSidebar";

function FichaDelSocio() {
  return (
    <div className="flex h-full w-full items-start">
      <DesktopSidebar activeItem="socios" />
      <div className="flex flex-col items-start self-stretch bg-[#f4f5f7] flex-1 overflow-auto">
        <div className="flex w-full items-center justify-between border-b border-solid border-[#e2e8f0] bg-[#ffffff] px-8 py-4 mobile:px-4">
          <div className="flex items-center gap-3">
            <svg
              className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#64748b] h-5 w-5 cursor-pointer"
              width="1em"
              height="1em"
              viewBox="0 0 24 24"
            >
              <path
                d="M19 12 L5 12"
                fill="none"
                stroke="rgb(0 0 0)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M12 19 L5 12 L12 5"
                fill="none"
                stroke="rgb(0 0 0)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-['Inter'] text-[14px] font-[500] leading-[21px] text-[#64748b]">
              Socios
            </span>
            <span className="font-['Inter'] text-[14px] font-[400] leading-[21px] text-[#94a3b8]">
              /
            </span>
            <span className="font-['Inter'] text-[14px] font-[600] leading-[21px] text-[#1e293b]">
              Ficha del Socio
            </span>
          </div>
        </div>
        <div className="flex w-full flex-col items-start gap-6 px-8 py-8 flex-1 mobile:px-4 mobile:py-6">
          <div className="flex w-full items-center gap-5 mobile:flex-col mobile:items-start">
            <div className="flex h-16 w-16 flex-none items-center justify-center rounded-[9999px] bg-[#f59e0b] min-w-[64px]">
              <span className="font-['Inter'] text-[24px] font-[700] leading-[36px] text-[#ffffff]">
                MC
              </span>
            </div>
            <div className="flex flex-col items-start gap-1 flex-1">
              <div className="flex items-center gap-3 mobile:flex-wrap">
                <span className="font-['Inter'] text-[24px] font-[700] leading-[36px] text-[#1e293b] mobile:text-[20px] mobile:leading-[30px] mobile:tracking-normal">
                  Martín Castillo
                </span>
                <div className="flex items-center justify-center rounded-[9999px] bg-[#fef3c7] px-3 py-0.5">
                  <span className="font-['Inter'] text-[12px] font-[600] leading-[18px] text-[#d97706]">
                    En riesgo
                  </span>
                </div>
              </div>
              <span className="font-['Inter'] text-[14px] font-[400] leading-[21px] text-[#64748b]">
                Socio desde Enero 2024 · Plan Premium Mensual
              </span>
            </div>
          </div>
          <div className="flex w-full items-start gap-6 flex-1 mobile:flex-col">
            <div className="flex flex-col items-start gap-6 flex-1">
              <div className="flex w-full flex-col items-start gap-4 rounded-xl border border-solid border-[#e2e8f0] bg-[#ffffff] px-6 py-6">
                <span className="font-['Inter'] text-[16px] font-[600] leading-[24px] text-[#1e293b]">
                  Datos de Contacto
                </span>
                <div className="flex w-full flex-col items-start gap-3">
                  <div className="flex w-full items-center gap-3">
                    <svg
                      className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#94a3b8] h-4 w-4"
                      width="1em"
                      height="1em"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2"
                        fill="none"
                        stroke="rgb(0 0 0)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M22 6 L12 13 L2 6"
                        fill="none"
                        stroke="rgb(0 0 0)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="font-['Inter'] text-[14px] font-[400] leading-[21px] text-[#475569]">
                      martin.castillo@email.com
                    </span>
                  </div>
                  <div className="flex w-full items-center gap-3">
                    <svg
                      className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#94a3b8] h-4 w-4"
                      width="1em"
                      height="1em"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.8 12.8 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.8 12.8 0 0 0 2.81.7A2 2 0 0 1 22 16.92"
                        fill="none"
                        stroke="rgb(0 0 0)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="font-['Inter'] text-[14px] font-[400] leading-[21px] text-[#475569]">
                      +54 11 5678-9012
                    </span>
                  </div>
                  <div className="flex w-full items-center gap-3">
                    <svg
                      className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#94a3b8] h-4 w-4"
                      width="1em"
                      height="1em"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0"
                        fill="none"
                        stroke="rgb(0 0 0)"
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
                        stroke="rgb(0 0 0)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="font-['Inter'] text-[14px] font-[400] leading-[21px] text-[#475569]">
                      Av. Corrientes 1234, CABA
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-4 rounded-xl border border-solid border-[#e2e8f0] bg-[#ffffff] px-6 py-6">
                <span className="font-['Inter'] text-[16px] font-[600] leading-[24px] text-[#1e293b]">
                  Membresía
                </span>
                <div className="flex w-full items-start gap-6 mobile:flex-col mobile:gap-4">
                  <div className="flex flex-col items-start gap-1 flex-1">
                    <span className="font-['Inter'] text-[12px] font-[500] leading-[18px] text-[#94a3b8]">
                      TIPO DE PLAN
                    </span>
                    <span className="font-['Inter'] text-[14px] font-[600] leading-[21px] text-[#1e293b]">
                      Premium Mensual
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-1 flex-1">
                    <span className="font-['Inter'] text-[12px] font-[500] leading-[18px] text-[#94a3b8]">
                      VENCIMIENTO
                    </span>
                    <span className="font-['Inter'] text-[14px] font-[600] leading-[21px] text-[#1e293b]">
                      15 Jul 2026
                    </span>
                  </div>
                  <div className="flex flex-col items-start gap-1 flex-1">
                    <span className="font-['Inter'] text-[12px] font-[500] leading-[18px] text-[#94a3b8]">
                      CUOTA MENSUAL
                    </span>
                    <span className="font-['Inter'] text-[14px] font-[600] leading-[21px] text-[#1e293b]">
                      $18.500
                    </span>
                  </div>
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-5 rounded-xl border border-solid border-[#e2e8f0] bg-[#ffffff] px-6 py-6">
                <div className="flex w-full items-center justify-between">
                  <span className="font-['Inter'] text-[16px] font-[600] leading-[24px] text-[#1e293b]">
                    Health Score
                  </span>
                  <div className="flex items-center justify-center rounded-[9999px] bg-[#fee2e2] px-3 py-1">
                    <span className="font-['Inter'] text-[20px] font-[700] leading-[30px] text-[#b91c1c]">
                      8/10
                    </span>
                  </div>
                </div>
                <div className="flex w-full flex-col items-start gap-3">
                  <div className="flex w-full flex-col items-start gap-1.5">
                    <div className="flex w-full items-center justify-between">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#475569]">
                        Frecuencia de asistencia
                      </span>
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[19.5px] text-[#ef4444]">
                        Bajo
                      </span>
                    </div>
                    <div className="flex h-2 w-full flex-none items-start rounded-[9999px] bg-[#f1f5f9]">
                      <div className="flex h-2 items-start rounded-[9999px] bg-[#ef4444] w-[25%]" />
                    </div>
                  </div>
                  <div className="flex w-full flex-col items-start gap-1.5">
                    <div className="flex w-full items-center justify-between">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#475569]">
                        Regularidad semanal
                      </span>
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[19.5px] text-[#f59e0b]">
                        Medio
                      </span>
                    </div>
                    <div className="flex h-2 w-full flex-none items-start rounded-[9999px] bg-[#f1f5f9]">
                      <div className="flex h-2 items-start rounded-[9999px] bg-[#f59e0b] w-[45%]" />
                    </div>
                  </div>
                  <div className="flex w-full flex-col items-start gap-1.5">
                    <div className="flex w-full items-center justify-between">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#475569]">
                        Tendencia últimos 30 días
                      </span>
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[19.5px] text-[#ef4444]">
                        Negativa
                      </span>
                    </div>
                    <div className="flex h-2 w-full flex-none items-start rounded-[9999px] bg-[#f1f5f9]">
                      <div className="flex h-2 items-start rounded-[9999px] bg-[#ef4444] w-[20%]" />
                    </div>
                  </div>
                  <div className="flex w-full flex-col items-start gap-1.5">
                    <div className="flex w-full items-center justify-between">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#475569]">
                        Pagos al día
                      </span>
                      <span className="font-['Inter'] text-[13px] font-[600] leading-[19.5px] text-[#22c55e]">
                        Sí
                      </span>
                    </div>
                    <div className="flex h-2 w-full flex-none items-start rounded-[9999px] bg-[#f1f5f9]">
                      <div className="flex h-2 grow shrink-0 basis-0 items-start rounded-[9999px] bg-[#22c55e]" />
                    </div>
                  </div>
                </div>
                <div className="flex w-full items-start gap-2.5 rounded-[8px] bg-[#fff7ed] px-3.5 py-3.5">
                  <svg
                    className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#d97706] h-4 w-4 min-w-[16px] mt-0.5"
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
                      stroke="rgb(0 0 0)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 8 L12 12"
                      fill="none"
                      stroke="rgb(0 0 0)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 16 L12.01 16"
                      fill="none"
                      stroke="rgb(0 0 0)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="font-['Inter'] text-[13px] font-[400] leading-[20px] text-[#92400e]">
                    Martín redujo su frecuencia de 4x/semana a 1x en los últimos
                    30 días. No asiste hace 12 días. Alto riesgo de abandono si
                    no se actúa.
                  </span>
                </div>
                <div className="flex w-full flex-col items-start gap-3">
                  <span className="font-['Inter'] text-[13px] font-[600] leading-[19.5px] text-[#475569]">
                    Check-ins últimos 3 meses
                  </span>
                  <div className="flex w-full items-end">
                    <svg
                      className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#171717] w-full h-[100px]"
                      width="1em"
                      height="1em"
                      viewBox="0 0 320 100"
                    >
                      <path
                        d="M0 25 L320 25"
                        fill="none"
                        stroke="rgb(241 245 249)"
                        strokeWidth="1"
                        strokeLinecap="butt"
                        strokeLinejoin="miter"
                      />
                      <path
                        d="M0 50 L320 50"
                        fill="none"
                        stroke="rgb(241 245 249)"
                        strokeWidth="1"
                        strokeLinecap="butt"
                        strokeLinejoin="miter"
                      />
                      <path
                        d="M0 75 L320 75"
                        fill="none"
                        stroke="rgb(241 245 249)"
                        strokeWidth="1"
                        strokeLinecap="butt"
                        strokeLinejoin="miter"
                      />
                      <path
                        d="m0 20 26-2 27 4 27-7 27 10 26-5 27 15 27 10 26 10 27 10 27 10 26 7 27 6v12H0Z"
                        fill="rgb(239 68 68 / 0.08)"
                      />
                      <path
                        d="M0 20 L26 18 L53 22 L80 15 L107 25 L133 20 L160 35 L187 45 L213 55 L240 65 L267 75 L293 82 L320 88"
                        fill="none"
                        stroke="rgb(239 68 68)"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <ellipse
                        cx="0"
                        cy="20"
                        rx="3"
                        ry="3"
                        fill="rgb(239 68 68)"
                      />
                      <ellipse
                        cx="26"
                        cy="18"
                        rx="3"
                        ry="3"
                        fill="rgb(239 68 68)"
                      />
                      <ellipse
                        cx="53"
                        cy="22"
                        rx="3"
                        ry="3"
                        fill="rgb(239 68 68)"
                      />
                      <ellipse
                        cx="80"
                        cy="15"
                        rx="3"
                        ry="3"
                        fill="rgb(239 68 68)"
                      />
                      <ellipse
                        cx="107"
                        cy="25"
                        rx="3"
                        ry="3"
                        fill="rgb(239 68 68)"
                      />
                      <ellipse
                        cx="133"
                        cy="20"
                        rx="3"
                        ry="3"
                        fill="rgb(245 158 11)"
                      />
                      <ellipse
                        cx="160"
                        cy="35"
                        rx="3"
                        ry="3"
                        fill="rgb(245 158 11)"
                      />
                      <ellipse
                        cx="187"
                        cy="45"
                        rx="3"
                        ry="3"
                        fill="rgb(245 158 11)"
                      />
                      <ellipse
                        cx="213"
                        cy="55"
                        rx="3"
                        ry="3"
                        fill="rgb(239 68 68)"
                      />
                      <ellipse
                        cx="240"
                        cy="65"
                        rx="3"
                        ry="3"
                        fill="rgb(239 68 68)"
                      />
                      <ellipse
                        cx="267"
                        cy="75"
                        rx="3"
                        ry="3"
                        fill="rgb(239 68 68)"
                      />
                      <ellipse
                        cx="293"
                        cy="82"
                        rx="3"
                        ry="3"
                        fill="rgb(239 68 68)"
                      />
                      <ellipse
                        cx="320"
                        cy="88"
                        rx="3"
                        ry="3"
                        fill="rgb(239 68 68)"
                      />
                    </svg>
                  </div>
                  <div className="flex w-full items-center justify-between">
                    <span className="font-['Inter'] text-[11px] font-[400] leading-[16.5px] text-[#94a3b8]">
                      Abril
                    </span>
                    <span className="font-['Inter'] text-[11px] font-[400] leading-[16.5px] text-[#94a3b8]">
                      Mayo
                    </span>
                    <span className="font-['Inter'] text-[11px] font-[400] leading-[16.5px] text-[#94a3b8]">
                      Junio
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col items-start gap-6 flex-1">
              <div className="flex w-full flex-col items-start gap-5 rounded-xl border border-solid border-[#e2e8f0] bg-[#ffffff] px-6 py-6">
                <div className="flex w-full items-center gap-3">
                  <div className="flex h-9 w-9 flex-none items-center justify-center rounded-[8px] bg-[#f0fdf4]">
                    <svg
                      className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#22c55e] h-5 w-5"
                      width="1em"
                      height="1em"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
                        fill="none"
                        stroke="rgb(0 0 0)"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <span className="font-['Inter'] text-[16px] font-[600] leading-[24px] text-[#1e293b]">
                    Asistente de Reactivación
                  </span>
                </div>
                <div className="flex w-full items-center gap-2 rounded-[8px] bg-[#eff6ff] px-3 py-2">
                  <svg
                    className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#3b82f6] h-4 w-4"
                    width="1em"
                    height="1em"
                    viewBox="0 0 24 24"
                  >
                    <path
                      d="M13 2 L3 14 L12 14 L11 22 L21 10 L12 10 L13 2 Z"
                      fill="none"
                      stroke="rgb(0 0 0)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#1d4ed8]">
                    Mensaje sugerido por IA basado en el perfil del socio
                  </span>
                </div>
                <div className="flex w-full flex-col items-start gap-3">
                  <span className="font-['Inter'] text-[13px] font-[600] leading-[19.5px] text-[#475569]">
                    Borrador del mensaje
                  </span>
                  <div className="flex w-full flex-col items-start rounded-[10px] border border-solid border-[#e2e8f0] bg-[#f8fafc] px-4 py-4">
                    <span className="font-['Inter'] text-[14px] font-[400] leading-[24px] text-[#334155]">
                      ¡Hola Martín! Soy Laura del equipo de GymMaximum. Noté
                      que no te vimos por acá hace 12 días y quería saber
                      cómo estás.
                    </span>
                    <span className="font-['Inter'] text-[14px] font-[400] leading-[24px] text-[#334155] mt-3">
                      Sé que a veces cuesta retomar la rutina, así que te cuento
                      que esta semana arrancamos un nuevo ciclo de clases
                      funcionales en horarios más flexibles. ¿Te gustaría
                      reservar un lugar?
                    </span>
                    <span className="font-['Inter'] text-[14px] font-[400] leading-[24px] text-[#334155] mt-3">
                      Si necesitás adaptar tu plan o tenés alguna consulta,
                      escribime y lo vemos juntos. Te esperamos!
                    </span>
                  </div>
                </div>
                <div className="flex w-full items-start gap-4 mobile:flex-col">
                  <div className="flex flex-col items-start gap-1.5 flex-1">
                    <span className="font-['Inter'] text-[12px] font-[500] leading-[18px] text-[#94a3b8]">
                      TONO
                    </span>
                    <div className="flex items-center gap-2 rounded-[8px] border border-solid border-[#e2e8f0] bg-[#ffffff] px-3 py-2">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#475569]">
                        Cercano y motivador
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-col items-start gap-1.5 flex-1">
                    <span className="font-['Inter'] text-[12px] font-[500] leading-[18px] text-[#94a3b8]">
                      CANAL
                    </span>
                    <div className="flex items-center gap-2 rounded-[8px] border border-solid border-[#e2e8f0] bg-[#ffffff] px-3 py-2">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#475569]">
                        WhatsApp
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex w-full flex-col items-start gap-3">
                  <div className="flex w-full items-center justify-center rounded-[10px] bg-[#22c55e] px-5 py-3 cursor-pointer hover:bg-[#16A34A]">
                    <div className="flex items-center gap-2.5">
                      <svg
                        className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#ffffff] h-5 w-5"
                        width="1em"
                        height="1em"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52s.198-.298.298-.497c.099-.198.05-.371-.025-.52s-.669-1.612-.916-2.207c-.242-.579-.487-.5-.669-.51a13 13 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074s2.096 3.2 5.077 4.487c.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413s.248-1.289.173-1.413c-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.82 9.82 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.82 11.82 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.9 11.9 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.82 11.82 0 0 0-3.48-8.413"
                          fill="rgb(0 0 0)"
                        />
                      </svg>
                      <span className="font-['Inter'] text-[14px] font-[600] leading-[21px] text-[#ffffff]">
                        Copiar y Enviar por WhatsApp
                      </span>
                    </div>
                  </div>
                  <div className="flex w-full items-center gap-3 mobile:flex-col">
                    <div className="flex items-center justify-center rounded-[10px] border border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-2.5 flex-1 cursor-pointer hover:bg-[#F8FAFC] mobile:w-full mobile:flex-none">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#475569]">
                        Regenerar mensaje
                      </span>
                    </div>
                    <div className="flex items-center justify-center rounded-[10px] border border-solid border-[#e2e8f0] bg-[#ffffff] px-4 py-2.5 flex-1 cursor-pointer hover:bg-[#F8FAFC] mobile:w-full mobile:flex-none">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#475569]">
                        Editar manualmente
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex w-full flex-col items-start gap-4 rounded-xl border border-solid border-[#e2e8f0] bg-[#ffffff] px-6 py-6">
                <span className="font-['Inter'] text-[16px] font-[600] leading-[24px] text-[#1e293b]">
                  Últimas Actividades
                </span>
                <div className="flex w-full flex-col items-start">
                  <div className="flex w-full items-start gap-3 border-b border-solid border-[#f1f5f9] py-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#fef2f2] min-w-[32px]">
                      <svg
                        className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#ef4444] h-4 w-4"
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
                          stroke="rgb(0 0 0)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M15 9 L9 15"
                          fill="none"
                          stroke="rgb(0 0 0)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M9 9 L15 15"
                          fill="none"
                          stroke="rgb(0 0 0)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="flex flex-col items-start gap-0.5 flex-1">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#1e293b]">
                        Sin check-in registrado
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                        Últimos 12 días sin actividad
                      </span>
                    </div>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                      20 Jun
                    </span>
                  </div>
                  <div className="flex w-full items-start gap-3 border-b border-solid border-[#f1f5f9] py-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#f0fdf4] min-w-[32px]">
                      <svg
                        className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#22c55e] h-4 w-4"
                        width="1em"
                        height="1em"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M20 6 L9 17 L4 12"
                          fill="none"
                          stroke="rgb(0 0 0)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="flex flex-col items-start gap-0.5 flex-1">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#1e293b]">
                        Check-in Musculación
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                        Ingreso a las 18:30
                      </span>
                    </div>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                      20 Jun
                    </span>
                  </div>
                  <div className="flex w-full items-start gap-3 border-b border-solid border-[#f1f5f9] py-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#f0fdf4] min-w-[32px]">
                      <svg
                        className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#22c55e] h-4 w-4"
                        width="1em"
                        height="1em"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M20 6 L9 17 L4 12"
                          fill="none"
                          stroke="rgb(0 0 0)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="flex flex-col items-start gap-0.5 flex-1">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#1e293b]">
                        Clase Funcional
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                        Asistencia confirmada
                      </span>
                    </div>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                      14 Jun
                    </span>
                  </div>
                  <div className="flex w-full items-start gap-3 py-3">
                    <div className="flex h-8 w-8 flex-none items-center justify-center rounded-[9999px] bg-[#eff6ff] min-w-[32px]">
                      <svg
                        className="font-['Inter'] text-[14px] font-[400] leading-[20px] text-[#3b82f6] h-4 w-4"
                        width="1em"
                        height="1em"
                        viewBox="0 0 24 24"
                      >
                        <path
                          d="M12 1 L12 23"
                          fill="none"
                          stroke="rgb(0 0 0)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <path
                          d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"
                          fill="none"
                          stroke="rgb(0 0 0)"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                    <div className="flex flex-col items-start gap-0.5 flex-1">
                      <span className="font-['Inter'] text-[13px] font-[500] leading-[19.5px] text-[#1e293b]">
                        Pago cuota Junio
                      </span>
                      <span className="font-['Inter'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                        Débito automático procesado
                      </span>
                    </div>
                    <span className="font-['Inter'] text-[12px] font-[400] leading-[18px] text-[#94a3b8]">
                      1 Jun
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FichaDelSocio;
