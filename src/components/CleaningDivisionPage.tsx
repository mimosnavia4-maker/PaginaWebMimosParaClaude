import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  MessageCircle,
  Phone,
  ShieldAlert,
  ShieldCheck,
  Store,
} from 'lucide-react';
import {
  APARTAMENTOS_TURISTICOS_DATA,
  LIMPIEZA_PROFESIONAL_DATA,
} from '../data/servicePagesData';
import {
  CONTACT_INFO,
  GESTION_INTEGRAL_AREAS,
  IMAGES,
  PACKS_APARTAMENTOS_BORRADOR,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import {
  trackFormPrepared,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/analytics';
import { PageHeroLight } from './PageHeroLight';

interface CleaningDivisionPageProps {
  variant?: 'limpieza' | 'apartamentos';
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const PROFESSIONAL_NAV_LINKS = [
  { href: '/limpieza-profesional-vigo', label: 'Limpieza profesional B2B' },
  {
    href: '/limpieza-apartamentos-turisticos-vigo',
    label: 'Apartamentos turísticos (VUT)',
  },
  { href: '/servicios-empresas', label: 'Lavandería para empresas' },
  { href: '/limpieza-casas-vigo', label: 'Casas y pisos particulares' },
  { href: '/limpieza-sofas-vigo', label: 'Sofás y colchones a domicilio' },
  {
    href: '/limpieza-incendios-siniestros-vigo',
    label: 'Incendios y siniestros',
  },
];

export const CleaningDivisionPage: React.FC<CleaningDivisionPageProps> = ({
  variant = 'limpieza',
  onNavigate,
}) => {
  const isVut = variant === 'apartamentos';

  const [nombreEmpresa, setNombreEmpresa] = useState('');
  const [telefono, setTelefono] = useState('');
  const [tipoInmueble, setTipoInmueble] = useState(
    isVut
      ? 'Limpieza entre reservas + lavandería de lencería propia (VUT)'
      : 'Limpieza periódica de Comunidad de Propietarios (portal y escaleras)'
  );
  const [frecuencia, setFrecuencia] = useState(
    isVut
      ? 'Rotación por reservas (franja 11:00–15:00)'
      : 'Servicio continuado semanal'
  );
  const [detalles, setDetalles] = useState('');
  const [aceptoPrivacidad, setAceptoPrivacidad] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [preparedReady, setPreparedReady] = useState(false);
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle'
  );
  const whatsappReadyRef = useRef<HTMLAnchorElement | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setTipoInmueble(
      isVut
        ? 'Limpieza entre reservas + lavandería de lencería propia (VUT)'
        : 'Limpieza periódica de Comunidad de Propietarios (portal y escaleras)'
    );
    setFrecuencia(
      isVut
        ? 'Rotación por reservas (franja 11:00–15:00)'
        : 'Servicio continuado semanal'
    );
    setPreparedReady(false);
    setErrorMsg('');
    setCopyStatus('idle');
  }, [isVut]);

  const currentPath = isVut
    ? '/limpieza-apartamentos-turisticos-vigo'
    : '/limpieza-profesional-vigo';

  const headerData = isVut
    ? {
        kicker:
          'Alojamientos turísticos VUT en Vigo · Franja 11:00–15:00 · Decreto 12/2017 (REAT)',
        h1: APARTAMENTOS_TURISTICOS_DATA.h1,
        subtitle: APARTAMENTOS_TURISTICOS_DATA.subtitulo,
        mobileSubtitle:
          'Limpieza entre huéspedes de 11:00 a 15:00 todo el año (incluidos fines de semana, festivos y agosto), lavandería de tu propia lencería en Navia, amenities y llaves en cajetín.',
        note: 'Trabajamos sobre tu propia ropa de cama y baño separada por vivienda (sin renting obligatorio). Gestionamos llaves en cajetines o punto acordado sin check-in presencial con viajeros.',
        mobileNoteLabel: 'Nota sobre lencería propia y llaves',
        mobileNoteHideLabel: 'Ocultar nota sobre lencería y llaves',
        breadcrumb: 'Apartamentos turísticos en Vigo',
        imgSrc: IMAGES.b2bApartamentos,
        imgAlt:
          'Ropa de cama y toallas preparadas por Tintorería Mimos para alojamientos turísticos en Vigo',
        imgCaption:
          'Planta propia en Navia y equipo operativo en Vigo: lavandería higienizada y calandrada en C/ Teixugueiras, 11, bajo 9 + rotación 11:00–15:00.',
        whatsappHref: CONTACT_INFO.whatsappApartamentosHref,
        ctaLabel: 'Pedir propuesta VUT con Mimo',
      }
    : {
        kicker:
          'Mantenimiento periódico en Vigo · RC, PRL y CAE al día · Visita gratuita',
        h1: LIMPIEZA_PROFESIONAL_DATA.h1,
        subtitle: LIMPIEZA_PROFESIONAL_DATA.subtitulo,
        mobileSubtitle:
          'Mantenimiento continuado de comunidades (LPH), oficinas, clínicas y locales en Vigo con personal en Régimen General, sustituciones cubiertas y visita técnica gratuita.',
        note: LIMPIEZA_PROFESIONAL_DATA.alcanceClaro,
        mobileNoteLabel: 'Nota sobre alcance del servicio',
        mobileNoteHideLabel: 'Ocultar alcance del servicio',
        breadcrumb: 'Limpieza profesional en Vigo',
        imgSrc: IMAGES.blogLimpiezaOficinas,
        imgAlt:
          'Limpieza profesional periódica de oficinas, comunidades de propietarios y locales en Vigo',
        imgCaption:
          'Atención centralizada en Navia (Vigo): personal en Régimen General con Seguro RC, PRL/CAE al día y soporte de planta textil propia.',
        whatsappHref: CONTACT_INFO.whatsappCleaningHref,
        ctaLabel: 'Concertar visita gratuita con Mimo',
      };

  const buildQuoteMessage = () => {
    const lines = [
      isVut
        ? 'Hola, Mimo. Quiero solicitar propuesta a medida para apartamento turístico (VUT) en Vigo.'
        : 'Hola, Mimo. Quiero solicitar visita técnica gratuita y presupuesto de limpieza profesional en Vigo.',
      `Contacto / Empresa / Comunidad: ${nombreEmpresa.trim()}`,
      `Teléfono: ${telefono.trim()}`,
      `Servicio: ${tipoInmueble}`,
      `Frecuencia: ${frecuencia}`,
    ];
    if (detalles.trim()) {
      lines.push(`Detalles: ${detalles.trim()}`);
    }
    return lines.join('\n');
  };

  const whatsappQuoteHref = buildMimoWhatsAppUrl(buildQuoteMessage());

  const handlePrepareQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombreEmpresa.trim() || !telefono.trim()) {
      setErrorMsg(
        'Por favor, indica tu nombre, comunidad o empresa y un teléfono de contacto.'
      );
      return;
    }
    if (!aceptoPrivacidad) {
      setErrorMsg(
        'Debes aceptar la política de privacidad para preparar tu solicitud.'
      );
      return;
    }
    setErrorMsg('');
    setPreparedReady(true);
    setCopyStatus('idle');
    trackFormPrepared(currentPath, `quote_${variant}`);
    requestAnimationFrame(() => {
      whatsappReadyRef.current?.focus({ preventScroll: true });
    });
  };

  const handleCopy = async () => {
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    try {
      if (
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== 'function'
      ) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(buildQuoteMessage());
      setCopyStatus('copied');
      copyTimeoutRef.current = window.setTimeout(
        () => setCopyStatus('idle'),
        3000
      );
    } catch {
      setCopyStatus('error');
      copyTimeoutRef.current = window.setTimeout(
        () => setCopyStatus('idle'),
        4500
      );
    }
  };

  const activeFaqs = isVut
    ? APARTAMENTOS_TURISTICOS_DATA.preguntasFrecuentes
    : LIMPIEZA_PROFESIONAL_DATA.preguntasFrecuentes;

  const activeChecklist = isVut
    ? APARTAMENTOS_TURISTICOS_DATA.checklistPresupuesto
    : LIMPIEZA_PROFESIONAL_DATA.checklistPresupuesto;

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="font-editorial-body focus:outline-hidden bg-white text-slate-900"
    >
      {/* Sub-navegación editorial entre divisiones profesionales */}
      <nav
        aria-label="Áreas profesionales de Tintorería Mimos"
        className="bg-white border-b border-slate-200/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-0.5 py-0.5 text-xs sm:text-sm">
            {PROFESSIONAL_NAV_LINKS.map((item) => {
              const isActive = item.href === currentPath;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => onNavigate(item.href, e)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`inline-flex items-center min-h-[44px] py-2 border-b-2 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'border-[#002147] text-[#002147] font-semibold'
                      : 'border-transparent text-slate-600 hover:text-[#0C65A1] font-medium'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 1. Cabecera editorial */}
      <PageHeroLight
        editorial={true}
        compactMobile={true}
        breadcrumbs={[
          { label: 'Inicio', href: '/' },
          { label: headerData.breadcrumb },
        ]}
        onNavigate={onNavigate}
        kicker={headerData.kicker}
        title={headerData.h1}
        description={headerData.subtitle}
        mobileDescription={headerData.mobileSubtitle}
        note={headerData.note}
        mobileNoteLabel={headerData.mobileNoteLabel}
        mobileNoteHideLabel={headerData.mobileNoteHideLabel}
        whatsappHref={headerData.whatsappHref}
        whatsappLabel={headerData.ctaLabel}
        onWhatsAppClick={() =>
          trackWhatsAppClick(currentPath, `b2b_${variant}_hero`, {
            service_id: `b2b-${variant}`,
          })
        }
        secondaryAction={{
          label: `Llamar al ${CONTACT_INFO.phoneDisplay}`,
          href: CONTACT_INFO.phoneHref,
          icon: <Phone className="w-4 h-4 text-[#0C65A1]" aria-hidden="true" />,
          isInternalRoute: false,
          onClick: () => trackPhoneClick(currentPath, `b2b_${variant}_hero`),
        }}
        image={{
          src: headerData.imgSrc,
          alt: headerData.imgAlt,
          caption: headerData.imgCaption,
          fallbackTitle: 'Tintorería Mimos Navia · División Profesional',
          fallbackSubtitle: 'Atención centralizada en Vigo y comarca',
        }}
      />

      {/* 2A. CUERPO ESPECÍFICO DE LIMPIEZA PROFESIONAL */}
      {!isVut && (
        <>
          <section
            aria-labelledby="garantias-b2b-heading"
            className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="max-w-3xl space-y-2">
                <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                  Respaldo legal para juntas LPH, administradores de fincas y empresas
                </p>
                <h2
                  id="garantias-b2b-heading"
                  className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                >
                  Garantías de contratación, personal propio y visita gratuita
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {LIMPIEZA_PROFESIONAL_DATA.garantiasOperativas.map((g, idx) => (
                  <article
                    key={g.titulo}
                    className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 space-y-2"
                  >
                    <p className="text-xs font-mono font-medium text-[#0C65A1] tabular-nums">
                      0{idx + 1}
                    </p>
                    <h3 className="font-editorial-display text-lg font-medium text-[#002147] leading-snug">
                      {g.titulo}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {g.detalle}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section
            aria-labelledby="areas-b2b-heading"
            className="py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="max-w-3xl space-y-2.5">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/ositos/osito-limpieza.webp"
                    alt=""
                    aria-hidden="true"
                    width={52}
                    height={52}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-13 h-13 object-contain mix-blend-multiply shrink-0"
                  />
                  <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                    Mantenimiento continuado en Vigo y área de influencia
                  </p>
                </div>
                <h2
                  id="areas-b2b-heading"
                  className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                >
                  Áreas de limpieza profesional y cuidado textil para tu edificio o negocio
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {LIMPIEZA_PROFESIONAL_DATA.areasLimpieza.map((area) => (
                  <article
                    key={area.id}
                    className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6"
                  >
                    <div className="space-y-4">
                      <div className="space-y-1.5">
                        <p className="text-xs font-mono font-medium text-[#0C65A1] tabular-nums">
                          {area.index} · {area.etiqueta}
                        </p>
                        <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                          {area.titulo}
                        </h3>
                        <p className="text-sm text-slate-600 leading-[1.65]">
                          {area.descripcion}
                        </p>
                      </div>

                      <ul className="divide-y divide-slate-200/70 border-t border-slate-200/70 pt-1 text-xs sm:text-sm text-slate-700">
                        {area.incluye.map((item) => (
                          <li
                            key={item}
                            className="py-2.5 flex items-start gap-2.5 leading-relaxed"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200/80">
                      <a
                        href={area.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackWhatsAppClick(currentPath, `b2b_area_${area.id}`, {
                            service_id: area.id,
                          })
                        }
                        className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Solicitar visita / presupuesto</span>
                      </a>
                      {area.enlaceHref && area.enlaceTexto && (
                        <a
                          href={area.enlaceHref}
                          onClick={(e) => onNavigate(area.enlaceHref!, e)}
                          className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline"
                        >
                          <span>{area.enlaceTexto}</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
              </div>

              {/* Bloque destacado Pack Combinado Limpieza + Lavandería (sin doble borde) */}
              <div className="rounded-2xl bg-[#F4F9FE] border border-[#0C65A1]/25 p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="text-xs font-semibold text-[#0C65A1]">
                    Pack combinado · Planta propia de lavandería en Navia
                  </p>
                  <h2 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15]">
                    ¿Tu clínica, peluquería o empresa necesita también lavandería de batas y toallas?
                  </h2>
                  <p className="text-sm text-slate-700 leading-[1.65]">
                    Unifica en un único proveedor la limpieza periódica de tu centro y el lavado separado con planchado en calandra de uniformes, toallas o sábanas de camilla (suciedad habitual) con factura mensual agrupada con CIF.
                  </p>
                </div>
                <a
                  href="/servicios-empresas"
                  onClick={(e) => onNavigate('/servicios-empresas', e)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Ver pack combinado para empresas</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </>
      )}

      {/* 2B. CUERPO ESPECÍFICO DE APARTAMENTOS TURÍSTICOS (VUT) */}
      {isVut && (
        <>
          <section
            aria-labelledby="claves-vut-heading"
            className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="max-w-3xl space-y-2">
                <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                  Operativa pensada para anfitriones y gestoras VUT en Vigo
                </p>
                <h2
                  id="claves-vut-heading"
                  className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                >
                  Rotación puntual 11:00–15:00 todo el año y control integral por vivienda
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {APARTAMENTOS_TURISTICOS_DATA.clavesDiferenciales.map(
                  (clave, idx) => (
                    <article
                      key={clave.titulo}
                      className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 space-y-2"
                    >
                      <p className="text-xs font-mono font-medium text-[#0C65A1] tabular-nums">
                        0{idx + 1}
                      </p>
                      <h3 className="font-editorial-display text-lg font-medium text-[#002147] leading-snug">
                        {clave.titulo}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {clave.detalle}
                      </p>
                    </article>
                  )
                )}
              </div>
            </div>
          </section>

          <section
            aria-labelledby="modalidades-vut-heading"
            className="py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="max-w-3xl space-y-2">
                <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                  Tres niveles de colaboración para propietarios y anfitriones
                </p>
                <h2
                  id="modalidades-vut-heading"
                  className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                >
                  Modalidades de servicio para apartamentos turísticos en Vigo
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                  Tú decides qué tareas prefieres seguir gestionando personalmente y cuáles delegar en Mimos. Valoramos juntos la rotación de tu alojamiento y tu lencería propia para ofrecerte una propuesta personalizada.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {PACKS_APARTAMENTOS_BORRADOR.map((pack) => {
                  const isIntegral = pack.id === 'pack-gestion-integral';
                  const anchorId =
                    pack.id === 'pack-lenceria'
                      ? 'lenceria'
                      : pack.id === 'pack-checkout'
                      ? 'rotacion'
                      : undefined;
                  return (
                    <article
                      key={pack.id}
                      id={anchorId}
                      className={`scroll-mt-24 rounded-2xl border p-6 sm:p-7 flex flex-col justify-between space-y-6 ${
                        isIntegral
                          ? 'bg-[#F4F9FE] border-[#0C65A1]/40'
                          : 'bg-white border-slate-200/80'
                      }`}
                    >
                      <div className="space-y-4">
                        <div className="space-y-1.5">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium">
                            <span className="text-[#0C65A1]">{pack.estado}</span>
                            {isIntegral && (
                              <>
                                <span aria-hidden="true" className="text-slate-300">
                                  ·
                                </span>
                                <span className="font-semibold text-[#13733B]">
                                  Servicio más completo
                                </span>
                              </>
                            )}
                          </div>
                          <h3 className="font-editorial-display text-xl font-medium text-[#002147] leading-snug">
                            {pack.nombre}
                          </h3>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {pack.descripcion}
                          </p>
                        </div>

                        <ul className="divide-y divide-slate-200/70 border-t border-slate-200/70 text-xs sm:text-sm text-slate-700">
                          {pack.incluye.map((inc) => (
                            <li
                              key={inc}
                              className="py-2.5 flex items-start gap-2.5 leading-relaxed"
                            >
                              <CheckCircle2
                                className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <a
                        href={pack.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          trackWhatsAppClick(currentPath, `vut_pack_${pack.id}`, {
                            service_id: pack.id,
                          })
                        }
                        className="w-full inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-xs sm:text-sm py-3 px-5 rounded-full transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>{pack.ctaTexto}</span>
                      </a>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Modalidad 3: Coordinación Integral en 4 áreas (banda propia sin cajas anidadas) */}
          <section
            id="integral"
            aria-labelledby="integral-vut-heading"
            className="scroll-mt-20 py-12 sm:py-16 lg:py-22 bg-[#F4F9FE] border-b border-slate-200/70"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="max-w-3xl space-y-2.5">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/ositos/osito-apartamentos.webp"
                    alt=""
                    aria-hidden="true"
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 object-contain mix-blend-multiply shrink-0"
                  />
                  <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0C65A1]">
                    <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Modalidad 3 · Servicio integral a medida para propietarios</span>
                  </p>
                </div>
                <h2
                  id="integral-vut-heading"
                  className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                >
                  Coordinación Integral de Limpieza, Lavandería y Llaves
                </h2>
                <p className="text-sm sm:text-base text-slate-700 leading-[1.65]">
                  Tú gestionas tus reservas y precios en Airbnb o Booking. Mimos cubre la operativa crítica: limpieza de 11:00 a 15:00 incluidos fines de semana, festivos y agosto, lavandería de tu lencería propia separada por vivienda, reposición de amenities, llaves en cajetín (sin check-in presencial) y foto-reporte de incidencias.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                {GESTION_INTEGRAL_AREAS.map((area) => (
                  <article
                    key={area.numero}
                    className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-3"
                  >
                    <p className="text-xs font-mono font-medium text-[#0C65A1] tabular-nums">
                      Área {area.numero}
                    </p>
                    <h3 className="font-editorial-display text-lg font-medium text-[#002147] leading-snug">
                      {area.titulo}
                    </h3>
                    <ul className="space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed pt-2 border-t border-slate-200/70">
                      {area.puntos.map((punto) => (
                        <li key={punto} className="flex items-start gap-2">
                          <Check
                            className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{punto}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>

              <div className="pt-8 border-t border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                    Un único interlocutor local para coordinar limpieza, lencería propia, llaves en cajetines y reporte visual en cada cambio de huésped.
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Analizamos el tamaño, número de camas y calendario real de tu apartamento en Vigo para diseñar una propuesta a medida, sin tarifas estándar rígidas.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0">
                  <a
                    href={buildMimoWhatsAppUrl(
                      'Hola, Mimo. Quiero delegar la coordinación operativa de mi apartamento turístico en Vigo y consultar una propuesta a medida.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick(currentPath, 'vut_integral_section', {
                        service_id: 'vut-integral',
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Delegar mi apartamento turístico</span>
                  </a>
                  <a
                    href="/blog/protocolo-rotacion-apartamentos-turisticos-vigo"
                    onClick={(e) =>
                      onNavigate(
                        '/blog/protocolo-rotacion-apartamentos-turisticos-vigo',
                        e
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline whitespace-nowrap shrink-0 px-2"
                  >
                    <span>Checklist rotación 11:00–15:00</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href="/blog/como-preparar-apartamento-turistico-entre-huespedes"
                    onClick={(e) =>
                      onNavigate(
                        '/blog/como-preparar-apartamento-turistico-entre-huespedes',
                        e
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline whitespace-nowrap shrink-0 px-2"
                  >
                    <span>Guía Decreto 12/2017 y lencería</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* Urgencias VUT sin barra lateral gruesa */}
          <section
            id="urgencias"
            aria-labelledby="urgencias-vut-heading"
            className="scroll-mt-20 py-10 sm:py-12 bg-white border-b border-slate-200/70"
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="space-y-2 max-w-2xl">
                  <p className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#9E440E]">
                    <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Urgencias VUT · Mismo día, sábados, domingos y festivos</span>
                  </p>
                  <h2
                    id="urgencias-vut-heading"
                    className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]"
                  >
                    ¿Tienes una entrada imprevista hoy, en fin de semana o festivo?
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Cubrimos rotaciones urgentes en Vigo (limpieza de salida, cambio de lencería o repaso rápido tras imprevistos). Escríbenos directo por WhatsApp con la zona y la hora límite de entrada.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
                  <a
                    href={buildMimoWhatsAppUrl(
                      'Hola, Mimo. Tengo una URGENCIA en mi apartamento turístico en Vigo (mismo día / sábado / domingo / festivo). ¿Podéis cubrirla?'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick(currentPath, 'vut_urgencias_block', {
                        service_id: 'vut-urgencias',
                      })
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors sm:whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Consultar urgencia por WhatsApp</span>
                  </a>
                  <a
                    href={CONTACT_INFO.phoneHref}
                    onClick={() => trackPhoneClick(currentPath, 'vut_urgencias_tel')}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <Phone className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* 3. QUÉ ENVIAR PARA PRESUPUESTO + PREGUNTAS FRECUENTES (Columna única editorial) */}
      <section
        aria-labelledby="preguntas-frecuentes-b2b-heading"
        className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
          {/* Bloque CRO checklist sin doble borde */}
          <div className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="max-w-3xl space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Valoración transparente sin tarifas rígidas
              </p>
              <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                ¿De qué depende el presupuesto y qué enviar por WhatsApp a Mimo?
              </h2>
              <p className="text-sm text-slate-600 leading-[1.65]">
                {isVut
                  ? 'Cada vivienda turística tiene una configuración y cadencia distinta. Indícanos estos 3 datos por WhatsApp para prepararte una propuesta a medida:'
                  : 'No aplicamos precios estándar sin ver el inmueble. Para orientarte rápido o concertar la visita técnica gratuita, envíanos estos 3 datos:'}
              </p>
            </div>

            <ol className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-200/80 border-t border-slate-200/80 pt-5 text-xs sm:text-sm text-slate-700">
              {activeChecklist.map((item, idx) => (
                <li
                  key={item}
                  className="py-4 first:pt-0 last:pb-0 md:py-0 md:px-6 md:first:pl-0 md:last:pr-0 space-y-1.5"
                >
                  <span className="font-mono font-medium text-[#0C65A1] tabular-nums block">
                    0{idx + 1}
                  </span>
                  <p className="leading-relaxed">{item}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* FAQs en columna única max-w-3xl */}
          <div id="preguntas-frecuentes-b2b" className="max-w-3xl mx-auto">
            <div className="mb-8 space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Dudas frecuentes antes de contratar
              </p>
              <h2
                id="preguntas-frecuentes-b2b-heading"
                className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                {isVut
                  ? 'Preguntas frecuentes sobre limpieza y lavandería de apartamentos turísticos en Vigo'
                  : 'Preguntas frecuentes sobre limpieza profesional de comunidades, oficinas y locales en Vigo'}
              </h2>
            </div>

            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {activeFaqs.map((faq) => (
                <details key={faq.pregunta} className="group py-4 sm:py-5">
                  <summary className="min-h-[44px] font-semibold text-[#002147] cursor-pointer list-none flex items-center justify-between gap-4 text-[15px] sm:text-base">
                    <span>{faq.pregunta}</span>
                    <span
                      aria-hidden="true"
                      className="text-[#0C65A1] text-xl font-light group-open:rotate-45 transition-transform shrink-0"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm sm:text-[15px] text-slate-600 leading-[1.7] pr-6">
                    {faq.respuesta}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. FORMULARIO DE SOLICITUD PERSONALIZADA + PIE DE NAVEGACIÓN */}
      <section
        id="presupuesto-b2b"
        aria-labelledby="form-b2b-heading"
        className="scroll-mt-20 py-12 sm:py-16 lg:py-22 bg-[#FAF9F6]"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <img
                  src={
                    isVut
                      ? '/images/ositos/osito-lenceria-vut.webp'
                      : '/images/ositos/osito-oficinas.webp'
                  }
                  alt=""
                  aria-hidden="true"
                  width={56}
                  height={56}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 object-contain mix-blend-multiply shrink-0"
                />
                <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                  Solicitud directa con Mimo · WhatsApp {CONTACT_INFO.whatsappNumber}
                </p>
              </div>
              <h2
                id="form-b2b-heading"
                className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em]"
              >
                {isVut
                  ? 'Prepara tu solicitud de propuesta VUT para Mimo'
                  : 'Solicita tu visita técnica gratuita o presupuesto con Mimo'}
              </h2>
              <p className="text-sm text-slate-600 leading-[1.65]">
                {isVut
                  ? 'Indícanos los datos básicos de tus apartamentos turísticos en Vigo para abrir WhatsApp con la consulta estructurada.'
                  : 'Indícanos el tipo de inmueble, frecuencia y barrio o polígono en Vigo para abrir WhatsApp con tu solicitud estructurada.'}
              </p>
            </div>

            <form onSubmit={handlePrepareQuote} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="b2b-nombre"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    {isVut
                      ? 'Nombre o gestor VUT *'
                      : 'Nombre, comunidad o empresa *'}
                  </label>
                  <input
                    id="b2b-nombre"
                    type="text"
                    required
                    autoComplete="name"
                    aria-required="true"
                    aria-invalid={Boolean(errorMsg && !nombreEmpresa.trim())}
                    aria-describedby={errorMsg ? 'b2b-error-msg' : undefined}
                    value={nombreEmpresa}
                    onChange={(e) => {
                      setNombreEmpresa(e.target.value);
                      setPreparedReady(false);
                    }}
                    placeholder={
                      isVut
                        ? 'Ej.: Apartamentos Ría / Laura'
                        : 'Ej.: Comunidad Plaza América 4 / Clínica'
                    }
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-base lg:text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="b2b-telefono"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    Teléfono *
                  </label>
                  <input
                    id="b2b-telefono"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    aria-required="true"
                    aria-invalid={Boolean(errorMsg && !telefono.trim())}
                    aria-describedby={errorMsg ? 'b2b-error-msg' : undefined}
                    value={telefono}
                    onChange={(e) => {
                      setTelefono(e.target.value);
                      setPreparedReady(false);
                    }}
                    placeholder="Ej.: 600 123 456"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-base lg:text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="b2b-tipo"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    Tipo de servicio
                  </label>
                  <select
                    id="b2b-tipo"
                    value={tipoInmueble}
                    onChange={(e) => {
                      setTipoInmueble(e.target.value);
                      setPreparedReady(false);
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-base lg:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  >
                    {isVut ? (
                      <>
                        <option value="Solo lavandería de lencería propia separada (VUT)">
                          Solo lavandería de lencería propia separada (VUT)
                        </option>
                        <option value="Limpieza entre reservas + lavandería de lencería propia (VUT)">
                          Limpieza entre reservas + lavandería de lencería propia (VUT)
                        </option>
                        <option value="Coordinación integral VUT (limpieza + lencería + amenities + llaves + foto-reporte)">
                          Coordinación integral VUT (limpieza + lencería + amenities + llaves)
                        </option>
                        <option value="Higienización de sofás y colchones de apartamento turístico">
                          Higienización de sofás y colchones de apartamento turístico
                        </option>
                      </>
                    ) : (
                      <>
                        <option value="Limpieza periódica de Comunidad de Propietarios (portal y escaleras)">
                          Limpieza periódica de Comunidad de Propietarios (LPH)
                        </option>
                        <option value="Limpieza periódica de Oficina o Despacho profesional">
                          Limpieza periódica de Oficina o Despacho profesional
                        </option>
                        <option value="Limpieza periódica de Clínica, Consulta o Centro Sanitario">
                          Limpieza periódica de Clínica o Consulta
                        </option>
                        <option value="Limpieza periódica de Local Comercial / Escaparates a cota cero">
                          Limpieza periódica de Local Comercial
                        </option>
                        <option value="Pack combinado: Limpieza de centro + Lavandería de batas/toallas">
                          Pack combinado: Limpieza + Lavandería de empresa
                        </option>
                        <option value="Limpieza de sofás, sillas de oficina o colchones a domicilio">
                          Limpieza de sofás, sillas o colchones a domicilio
                        </option>
                      </>
                    )}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="b2b-frecuencia"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    Frecuencia estimada
                  </label>
                  <select
                    id="b2b-frecuencia"
                    value={frecuencia}
                    onChange={(e) => {
                      setFrecuencia(e.target.value);
                      setPreparedReady(false);
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-base lg:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  >
                    {isVut ? (
                      <>
                        <option value="Rotación por reservas (franja 11:00–15:00)">
                          Rotación por reservas (franja 11:00–15:00)
                        </option>
                        <option value="Temporada alta (incluidos sábados, domingos, festivos y agosto)">
                          Temporada alta (sábados, domingos, festivos y agosto)
                        </option>
                        <option value="Entrega semanal de lencería propia limpia">
                          Entrega semanal de lencería propia limpia
                        </option>
                      </>
                    ) : (
                      <>
                        <option value="Servicio continuado semanal">
                          Servicio continuado semanal
                        </option>
                        <option value="2 o 3 días por semana">
                          2 o 3 días por semana
                        </option>
                        <option value="Servicio diario (L–V / L–S)">
                          Servicio diario (L–V / L–S)
                        </option>
                        <option value="Quincenal o refuerzo puntual de mantenimiento">
                          Quincenal o refuerzo puntual de mantenimiento
                        </option>
                      </>
                    )}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="b2b-detalles"
                  className="block text-sm font-medium text-[#002147] mb-1.5"
                >
                  {isVut
                    ? 'Número de apartamentos, camas y zona en Vigo (opcional)'
                    : 'Alturas o metros aproximados, barrio o polígono y horario deseado (opcional)'}
                </label>
                <textarea
                  id="b2b-detalles"
                  rows={2}
                  value={detalles}
                  onChange={(e) => {
                    setDetalles(e.target.value);
                    setPreparedReady(false);
                  }}
                  placeholder={
                    isVut
                      ? 'Ej.: 2 viviendas en Zona Náutico / Casco Vello, 4 camas, cambios 11:00–15:00...'
                      : 'Ej.: Portal de 5 plantas en As Travesas, 2 días/semana con CAE para administrador...'
                  }
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-base lg:text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                />
              </div>

              <label className="flex items-start gap-3 min-h-[44px] py-1.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={aceptoPrivacidad}
                  onChange={(e) => {
                    setAceptoPrivacidad(e.target.checked);
                    setErrorMsg('');
                  }}
                  className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0C65A1] focus:ring-[#0C65A1] shrink-0"
                />
                <span>
                  Acepto la{' '}
                  <a
                    href="/privacidad"
                    onClick={(e) => onNavigate('/privacidad', e)}
                    className="underline font-medium text-[#0C65A1] hover:text-[#002147]"
                  >
                    política de privacidad
                  </a>{' '}
                  de {CONTACT_INFO.legalName} (NIF {CONTACT_INFO.cif}) para gestionar esta solicitud comercial.
                </span>
              </label>

              {errorMsg && (
                <p
                  id="b2b-error-msg"
                  role="alert"
                  className="text-xs sm:text-sm font-medium text-[#9E440E]"
                >
                  {errorMsg}
                </p>
              )}

              {!preparedReady ? (
                <button
                  type="submit"
                  className="w-full min-h-[48px] bg-[#002147] hover:bg-[#0C65A1] text-white font-semibold text-sm sm:text-base py-3 px-6 rounded-full transition-colors cursor-pointer"
                >
                  {isVut
                    ? 'Preparar solicitud VUT para Mimo'
                    : 'Preparar solicitud de visita técnica'}
                </button>
              ) : (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-5 rounded-2xl bg-[#F4F9FE] space-y-3"
                >
                  <p className="text-xs sm:text-sm font-medium text-[#002147]">
                    Mensaje estructurado listo para enviar a Mimo:
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      ref={whatsappReadyRef}
                      href={whatsappQuoteHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick(
                          currentPath,
                          `b2b_${variant}_quote_form`,
                          {
                            service_id: `b2b-${variant}`,
                          }
                        )
                      }
                      className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm py-3 px-5 rounded-full transition-colors sm:whitespace-nowrap focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:ring-offset-2"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Abrir WhatsApp con Mimo</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[48px] bg-white border border-slate-300 hover:border-[#002147] text-[#002147] text-xs sm:text-sm font-medium py-3 px-5 rounded-full cursor-pointer transition-colors whitespace-nowrap shrink-0"
                    >
                      {copyStatus === 'copied' ? (
                        <>
                          <Check
                            className="w-4 h-4 text-[#13733B]"
                            aria-hidden="true"
                          />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Copiar texto</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div role="status" aria-live="polite" className="min-h-0">
                    {copyStatus === 'copied' && (
                      <span className="sr-only">
                        Texto de solicitud copiado al portapapeles.
                      </span>
                    )}
                    {copyStatus === 'error' && (
                      <p className="text-xs text-[#9E440E] font-medium">
                        No se pudo copiar automáticamente en este navegador; pulsa «Abrir WhatsApp con Mimo» para enviar el mensaje directamente.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </form>
          </div>

          <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <a
              href="/"
              onClick={(e) => onNavigate('/', e)}
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-slate-600 hover:text-[#002147] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Volver a la portada de Tintorería Mimos Navia</span>
            </a>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="/puntos-mimos"
                onClick={(e) => onNavigate('/puntos-mimos', e)}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline whitespace-nowrap"
              >
                <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ver tiendas en Vigo</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() => trackPhoneClick(currentPath, 'service_detail')}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-sm px-4 py-2 rounded-full transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
