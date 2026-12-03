import React, { useState } from 'react';
import { ArrowLeft, Mail, CheckCircle2, ShieldCheck, Copy, Check, Sparkles } from 'lucide-react';
import { CONTACT_INFO } from '../data/mimosData';

interface CareersPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const CareersPage: React.FC<CareersPageProps> = ({ onNavigate }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  const copyWithTextareaFallback = (text: string): boolean => {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      const succeeded = document.execCommand('copy');
      document.body.removeChild(textarea);
      return succeeded;
    } catch {
      return false;
    }
  };

  const handleCopyEmail = async () => {
    let copied = false;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      copied = copyWithTextareaFallback(CONTACT_INFO.email);
    }

    setCopyStatus(copied ? 'copied' : 'fallback');
    setTimeout(() => setCopyStatus('idle'), 3500);
  };

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="focus:outline-hidden bg-white border-b border-slate-200/70 flex-1"
    >
      {/* Cabecera editorial de empleo */}
      <section className="py-10 sm:py-14 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <nav aria-label="Migas de pan">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-600">
                <li>
                  <a
                    href="/"
                    onClick={(e) => onNavigate('/', e)}
                    className="inline-flex items-center min-h-[44px] text-slate-600 hover:text-[#0C65A1] underline-offset-4 hover:underline font-medium transition-colors"
                  >
                    Inicio
                  </a>
                </li>
                <li aria-hidden="true" className="text-slate-400">/</li>
                <li className="font-semibold text-[#0C65A1]">
                  Empleo — Únete a nosotros
                </li>
              </ol>
            </nav>

            <a
              href="/"
              onClick={(e) => onNavigate('/', e)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-white border border-slate-300 hover:border-[#002147] text-[#002147] text-xs sm:text-sm font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>Volver a portada</span>
            </a>
          </div>

          <p className="text-xs sm:text-[13px] font-medium text-[#0C65A1] mb-2">
            Trabaja en Tintorería Mimos · Vigo
          </p>
          <h1 className="font-editorial-display text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#002147] tracking-[-0.02em] leading-[1.08] mb-4 text-balance">
            Empleo — Únete a nosotros
          </h1>
          <p className="text-[15px] sm:text-base lg:text-[17px] text-slate-600 max-w-3xl leading-[1.65]">
            Tintorería Mimos mantiene abierta la recepción de candidaturas espontáneas para profesionales interesados en el ámbito del cuidado textil, lavandería y atención al público en Vigo:
          </p>
        </div>
      </section>

      {/* Las 2 áreas de empleo (Personal de tintorería y Personal de gestión textil) */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200/70">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {/* Perfil 1: Personal de tintorería */}
            <article className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col">
              <div className="aspect-[16/10] w-full bg-[#F4F9FE] overflow-hidden border-b border-slate-200/80">
                {!failedImgs.tintoreria ? (
                  <picture>
                    <source srcSet="/images/articulos/personal-tintoreria.webp" type="image/webp" />
                    <img
                      src="/images/articulos/personal-tintoreria.jpg"
                      alt="Personal de tintorería en Tintorería Mimos Vigo: atención al público, desmanchado, lavado y planchado"
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImgs((prev) => ({ ...prev, tintoreria: true }))}
                      className="w-full h-full object-cover"
                    />
                  </picture>
                ) : (
                  <div className="w-full h-full bg-[#F4F9FE] flex flex-col items-center justify-center p-6 text-center text-[#002147]">
                    <Sparkles className="w-8 h-8 text-[#0C65A1] mb-2" aria-hidden="true" />
                    <p className="font-semibold text-sm">Personal de tintorería y atención</p>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                    Área 1 · Tiendas y Taller Textil en Vigo
                  </p>
                  <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                    Personal de tintorería y atención
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                    Candidaturas espontáneas para funciones de <strong className="font-semibold text-[#002147]">atención al público, desmanchado, lavado y planchado de prendas</strong>. Si cuentas con experiencia previa en el sector textil o quieres incorporarte a nuestra bolsa de empleo, puedes remitirnos tu perfil.
                  </p>

                  <ul className="pt-2 space-y-2 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Recepción de prendas y atención al cliente en nuestras tiendas de Vigo.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Desmanchado específico, lavado profesional y cuidado de tejidos delicados.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Planchado profesional y preparación de pedidos.</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      'Candidatura espontánea - Personal de tintorería (Tintorería Mimos)'
                    )}`}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#0C65A1] hover:bg-[#094F80] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Enviar CV para Personal de tintorería</span>
                  </a>
                </div>
              </div>
            </article>

            {/* Perfil 2: Personal de gestión textil y lavandería */}
            <article className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col">
              <div className="aspect-[16/10] w-full bg-[#F4F9FE] overflow-hidden border-b border-slate-200/80">
                {!failedImgs.lavanderia ? (
                  <picture>
                    <source srcSet="/images/articulos/personal-limpieza.webp" type="image/webp" />
                    <img
                      src="/images/articulos/personal-limpieza.jpg"
                      alt="Personal de lavandería e higienización textil para alojamientos y empresas en Tintorería Mimos Vigo"
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImgs((prev) => ({ ...prev, lavanderia: true }))}
                      className="w-full h-full object-cover"
                    />
                  </picture>
                ) : (
                  <div className="w-full h-full bg-[#F4F9FE] flex flex-col items-center justify-center p-6 text-center text-[#002147]">
                    <Sparkles className="w-8 h-8 text-[#0C65A1] mb-2" aria-hidden="true" />
                    <p className="font-semibold text-sm">Gestión textil y lavandería para alojamientos</p>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                    Área 2 · Gestión Textil y Alojamientos
                  </p>
                  <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                    Gestión textil y lavandería para alojamientos
                  </h2>
                  <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                    Candidaturas espontáneas para la <strong className="font-semibold text-[#002147]">puesta a punto y rotación textil de lencería</strong> para apartamentos turísticos y clientes de empresa en Vigo.
                  </p>

                  <ul className="pt-2 space-y-2 text-xs sm:text-sm text-slate-700">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Preparación y empaquetado de juegos de cama y toallas para alojamientos turísticos.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Control de calidad y desmanchado de lencería de uso intensivo.</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>Apoyo en la coordinación de recogidas y entregas de lavandería para empresas.</span>
                    </li>
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <a
                    href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                      'Candidatura espontánea - Gestión textil y alojamientos (Tintorería Mimos)'
                    )}`}
                    className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#0C65A1] hover:bg-[#094F80] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors"
                  >
                    <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Enviar CV para Gestión textil y alojamientos</span>
                  </a>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Bloque directo de envío de currículum e información de protección de datos */}
      <section
        aria-labelledby="envio-cv-heading"
        className="py-12 sm:py-16 bg-[#FAF9F6]"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 space-y-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-2">
                <h2
                  id="envio-cv-heading"
                  className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]"
                >
                  ¿Cómo enviarnos tu currículum?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-[1.65] max-w-2xl">
                  Al pulsar en cualquiera de los botones de candidatura se abrirá automáticamente tu aplicación o programa de correo electrónico habitual (con el asunto preparado) para que puedas <strong className="font-semibold text-[#002147]">adjuntar tu currículum en formato PDF</strong> y enviárnoslo directamente a{' '}
                  <a
                    href={CONTACT_INFO.emailHref}
                    className="font-semibold text-[#0C65A1] hover:underline"
                  >
                    {CONTACT_INFO.email}
                  </a>{' '}
                  indicando tu experiencia o disponibilidad.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <a
                  href={`mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
                    'Currículum - Bolsa de Empleo Tintorería Mimos'
                  )}`}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#0C65A1] hover:bg-[#094F80] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors"
                >
                  <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Abrir correo para enviar CV</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-white hover:bg-[#F4F9FE] text-[#002147] font-medium text-sm px-5 py-3 rounded-full border border-slate-300 hover:border-[#002147] transition-colors cursor-pointer"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="w-4 h-4 text-[#13733B]" aria-hidden="true" />
                      <span>Correo copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Copiar correo</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div aria-live="polite" className="min-h-[1rem]">
              {copyStatus === 'copied' && (
                <p className="text-xs font-medium text-[#13733B]">
                  Dirección copiada al portapapeles: {CONTACT_INFO.email}
                </p>
              )}
              {copyStatus === 'fallback' && (
                <p className="text-xs text-slate-700">
                  No se pudo copiar automáticamente en este navegador. Escribe directamente a{' '}
                  <strong className="font-semibold text-[#002147] select-all">{CONTACT_INFO.email}</strong>.
                </p>
              )}
            </div>

            <div className="pt-4 border-t border-slate-200/80 flex items-start gap-2.5 text-xs text-slate-600">
              <ShieldCheck className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong className="font-semibold text-[#002147]">Información sobre Protección de Datos (RGPD):</strong> Los datos personales y currículums remitidos a {CONTACT_INFO.email} serán tratados por <strong className="font-semibold text-[#002147]">{CONTACT_INFO.legalName}</strong> con la única finalidad de gestionar su participación en nuestros procesos de selección de personal. Puede consultar más información y cómo ejercer sus derechos en nuestra{' '}
                <a
                  href="/privacidad"
                  onClick={(e) => onNavigate('/privacidad', e)}
                  className="text-[#0C65A1] font-semibold hover:underline"
                >
                  Política de Privacidad
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
