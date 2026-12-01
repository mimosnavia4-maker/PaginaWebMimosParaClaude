import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Store,
  Truck,
} from 'lucide-react';
import { SERVICIO_EMPRESAS_B2B_DATA } from '../data/servicePagesData';
import {
  CONTACT_INFO,
  TIENDAS_PROPIAS,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import {
  trackFormPrepared,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/analytics';
import { PageHeroLight } from './PageHeroLight';

interface BusinessLaundryPageProps {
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

const STORE_ROUTE_BY_ID: Record<string, string> = {
  'as-teixugueiras': '/tienda-mimos-navia-vigo',
  'gregorio-espino': '/tienda-mimos-gregorio-espino-vigo',
  'rua-venezuela': '/tienda-mimos-venezuela-vigo',
};

const SECTORES_FORMULARIO = [
  'Peluquería, barbería o centro de estética (toallas, capas, kimonos, batas)',
  'Clínica médica, dental, fisioterapia o veterinaria (suciedad habitual, sin riesgo biológico)',
  'Comercio, oficina, gimnasio o vestuario laboral con suciedad normal',
  'Pequeño lote puntual de cocina o eventos (chaquetillas, mandiles, 2–3 manteles)',
  'Otro negocio (prendas propias con suciedad habitual)',
] as const;

const MODALIDADES_ENTREGA_B2B = [
  'Entrega y recogida en una de las 3 tiendas de Vigo (Navia, Gregorio Espino o Venezuela)',
  'Recogida y entrega en mi local (a coordinar ruta y volumen con Mimo)',
  'A valorar según volumen con Mimo',
] as const;

const FRECUENCIAS_B2B = [
  'Semanal o varias veces por semana',
  'Quincenal o mensual',
  'Encargo puntual',
] as const;

export const BusinessLaundryPage: React.FC<BusinessLaundryPageProps> = ({
  onNavigate,
}) => {
  const [nombreEmpresa, setNombreEmpresa] = useState('');
  const [telefono, setTelefono] = useState('');
  const [sector, setSector] = useState<string>(SECTORES_FORMULARIO[0]);
  const [modalidadEntrega, setModalidadEntrega] = useState<string>(
    MODALIDADES_ENTREGA_B2B[0]
  );
  const [frecuencia, setFrecuencia] = useState<string>(FRECUENCIAS_B2B[0]);
  const [detalles, setDetalles] = useState('');
  const [facturaCif, setFacturaCif] = useState(true);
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

  const buildQuoteMessage = () => {
    const lines = [
      'Hola, Mimo. Escribo desde la web de empresas para consultar el lavado de nuestras propias prendas en Vigo.',
      `Empresa / Contacto: ${nombreEmpresa.trim()}`,
      `Teléfono: ${telefono.trim()}`,
      `Sector: ${sector}`,
      `Entrega / Recogida: ${modalidadEntrega}`,
      `Frecuencia estimada: ${frecuencia}`,
      `Facturación mensual con CIF: ${
        facturaCif ? 'Sí, la necesito' : 'No de momento / a valorar'
      }`,
    ];
    if (detalles.trim()) {
      lines.push(`Prendas, volumen y barrio en Vigo: ${detalles.trim()}`);
    }
    return lines.join('\n');
  };

  const whatsappQuoteHref = buildMimoWhatsAppUrl(buildQuoteMessage());

  const handlePrepareQuote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombreEmpresa.trim() || !telefono.trim()) {
      setErrorMsg(
        'Por favor, indica el nombre de tu negocio o contacto y un teléfono.'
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
    trackFormPrepared('/servicios-empresas', 'quote_empresas');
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
              const isActive = item.href === '/servicios-empresas';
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

      {/* 1. Cabecera editorial B2B */}
      <PageHeroLight
        editorial={true}
        compactMobile={true}
        breadcrumbs={[
          { label: 'Inicio', href: '/' },
          { label: 'Lavandería para empresas' },
        ]}
        onNavigate={onNavigate}
        kicker="Lavandería y tintorería B2B en Vigo · Planta propia en Navia"
        title={SERVICIO_EMPRESAS_B2B_DATA.h1}
        description={SERVICIO_EMPRESAS_B2B_DATA.subtitulo}
        mobileDescription="Lavado, secado y planchado de tus propias toallas, batas y uniformes en Navia en carros separados, sin renting ni permanencia y con factura mensual con CIF."
        note={SERVICIO_EMPRESAS_B2B_DATA.microResumenHero}
        mobileNoteLabel="Nota sobre servicio y facturación"
        mobileNoteHideLabel="Ocultar nota sobre servicio y facturación"
        whatsappHref={buildMimoWhatsAppUrl(
          'Hola, Mimo. Escribo desde la web de empresas. Quiero valorar el lavado de las propias prendas de mi negocio en Vigo (lotes separados, sin renting).'
        )}
        whatsappLabel="Pedir valoración con Mimo"
        onWhatsAppClick={() =>
          trackWhatsAppClick('/servicios-empresas', 'empresas_hero', {
            service_id: 'servicios-empresas',
          })
        }
        secondaryAction={{
          label: `Llamar al ${CONTACT_INFO.phoneDisplay}`,
          href: CONTACT_INFO.phoneHref,
          icon: (
            <Phone className="w-4 h-4 text-[#0C65A1]" aria-hidden="true" />
          ),
          isInternalRoute: false,
          onClick: () => trackPhoneClick('/servicios-empresas', 'empresas_hero'),
        }}
        image={{
          src: '/images/navia/planta-planchado-mimos-navia-vigo.webp',
          alt: 'Planta propia de lavandería y planchas de vapor de Tintorería Mimos en Navia, Vigo',
          caption:
            'Planta propia en Navia (C/ Teixugueiras, 11, bajo 9): lavado separado por cliente, secado integral frente al clima de Vigo y acabado en planchas de vapor.',
          fallbackTitle: 'Lavandería para empresas en Vigo',
          fallbackSubtitle:
            'Planta propia en Navia · Carros separados · Factura mensual CIF',
        }}
        extraContent={
          <div className="pt-0.5">
            <a
              href="#presupuesto-empresas"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById('presupuesto-empresas')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0C65A1] hover:text-[#002147] underline-offset-4 hover:underline"
            >
              <span>Preparar consulta guiada para Mimo</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>
        }
      />

      {/* 1B. Ventajas directas para tu negocio */}
      <section
        aria-labelledby="ventajas-directas-heading"
        className="py-10 sm:py-12 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <h2
            id="ventajas-directas-heading"
            className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0C65A1]"
          >
            <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Ventaja directa para tu negocio en Vigo</span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <article className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <CheckCircle2
                className="w-4 h-4 text-[#13733B] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-[#002147]">
                  Tus propias prendas, sin renting:
                </strong>{' '}
                no alquilas lencería ajena ni pierdes tus toallas o batas bordadas.
              </span>
            </article>
            <article className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <CheckCircle2
                className="w-4 h-4 text-[#13733B] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-[#002147]">
                  Carros separados y marcado:
                </strong>{' '}
                aislamos cargas por cliente y marcamos piezas repetidas para evitar pérdidas.
              </span>
            </article>
            <article className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <CheckCircle2
                className="w-4 h-4 text-[#13733B] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-[#002147]">
                  Secado completo para Vigo:
                </strong>{' '}
                olvídate del olor a humedad y de tender en el local en invierno.
              </span>
            </article>
            <article className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <CheckCircle2
                className="w-4 h-4 text-[#13733B] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <span>
                <strong className="font-semibold text-[#002147]">
                  Sin permanencia y factura CIF:
                </strong>{' '}
                pagas solo por lo enviado y eliges 3 tiendas o recogida concertada.
              </span>
            </article>
          </div>
        </div>
      </section>

      {/* 2. Sectores que cuidamos */}
      <section
        aria-labelledby="sectores-b2b-heading"
        className="py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2.5">
            <div className="flex items-center gap-3">
              <img
                src="/images/ositos/osito-lavanderia-negocios.webp"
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
                Navia, Gregorio Espino, Vigo centro y rutas concertadas · Prendas propias
              </p>
            </div>
            <h2
              id="sectores-b2b-heading"
              className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
            >
              {SERVICIO_EMPRESAS_B2B_DATA.sectoresTitulo}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
              {SERVICIO_EMPRESAS_B2B_DATA.sectoresSubtitulo}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICIO_EMPRESAS_B2B_DATA.sectores.map((sec) => (
              <article
                key={sec.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <p className="text-xs font-medium text-[#0C65A1]">
                      {sec.etiqueta}
                    </p>
                    <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                      {sec.titulo}
                    </h3>
                    <p className="text-sm text-slate-600 leading-[1.65]">
                      {sec.descripcion}
                    </p>
                  </div>

                  <ul className="divide-y divide-slate-200/70 border-t border-slate-200/70 pt-1 text-xs sm:text-sm text-slate-700">
                    {sec.items.map((item) => (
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

                <div className="pt-4 border-t border-slate-200/80">
                  <a
                    href={buildMimoWhatsAppUrl(sec.whatsappTexto)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick(
                        '/servicios-empresas',
                        'empresas_sector_card',
                        {
                          service_id: `empresas:${sec.id}`,
                        }
                      )
                    }
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 rounded-full bg-[#13733B] hover:bg-[#0F5C2F] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap"
                  >
                    <MessageCircle
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Consultar este sector con Mimo</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Proceso real en planta propia de Navia */}
      <section
        aria-labelledby="proceso-planta-heading"
        className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
              Planta propia en Navia · Control directo de principio a fin
            </p>
            <h2
              id="proceso-planta-heading"
              className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
            >
              {SERVICIO_EMPRESAS_B2B_DATA.procesoPlantaTitulo}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
              {SERVICIO_EMPRESAS_B2B_DATA.procesoPlantaSubtitulo}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SERVICIO_EMPRESAS_B2B_DATA.procesoPlanta.map((paso) => (
              <article
                key={paso.numero}
                className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 space-y-2"
              >
                <p className="text-xs font-mono font-medium text-[#0C65A1] tabular-nums">
                  Paso {paso.numero}
                </p>
                <h3 className="font-editorial-display text-lg font-medium text-[#002147] leading-snug">
                  {paso.titulo}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {paso.descripcion}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Filtrado positivo y exclusividad operativa (sin border-t-4) */}
      <section
        aria-labelledby="exclusividad-b2b-heading"
        className="py-12 sm:py-16 lg:py-22 bg-[#F4F9FE] border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#0C65A1] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Alternativa cercana frente a la gran lavandería industrial</span>
            </p>
            <h2
              id="exclusividad-b2b-heading"
              className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
            >
              {SERVICIO_EMPRESAS_B2B_DATA.exclusividadTitulo}
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-[1.65]">
              {SERVICIO_EMPRESAS_B2B_DATA.exclusividadSubtitulo}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {SERVICIO_EMPRESAS_B2B_DATA.exclusividadPuntos.map((punto, idx) => (
              <article
                key={punto.id}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 space-y-2.5"
              >
                <p className="text-xs font-mono font-medium text-[#0C65A1] tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147] leading-snug">
                  {punto.titulo}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {punto.descripcion}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Logística en Vigo + 3 Tiendas propias + Formulario cualificador B2B */}
      <section
        id="presupuesto-empresas"
        aria-labelledby="logistica-b2b-heading"
        className="scroll-mt-20 py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#0C65A1] flex items-center gap-1.5">
              <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Logística flexible y facturación fiscal</span>
            </p>
            <h2
              id="logistica-b2b-heading"
              className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
            >
              {SERVICIO_EMPRESAS_B2B_DATA.ventajasTitulo}
            </h2>
          </div>

          {/* 4 pilares logísticos */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICIO_EMPRESAS_B2B_DATA.ventajas.map((v) => (
              <article
                key={v.numero}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-2.5"
              >
                <p className="text-xs font-mono font-medium text-[#0C65A1] tabular-nums">
                  {v.numero} · Logística
                </p>
                <h3 className="font-editorial-display text-lg font-medium text-[#002147] leading-snug">
                  {v.titulo}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {v.descripcion}
                </p>
              </article>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Columna izquierda: Las 3 tiendas propias en Vigo */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-editorial-display text-xl font-medium text-[#002147]">
                  Nuestras 3 tiendas propias en Vigo
                </h3>
                <a
                  href="/puntos-mimos"
                  onClick={(e) => onNavigate('/puntos-mimos', e)}
                  className="inline-flex items-center gap-1 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Ver mapa</span>
                </a>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Si eres autónomo o gestionas un comercio, clínica o peluquería pequeña, puedes entregar y recoger directamente en mostrador en cualquiera de nuestras tiendas de Vigo, o coordinar recogida en tu local con Mimo.
              </p>

              <div className="space-y-3">
                {TIENDAS_PROPIAS.map((t) => {
                  const storeUrl =
                    STORE_ROUTE_BY_ID[t.id] || '/puntos-mimos';
                  const cleanTel = `tel:+34${t.telefono.replace(/\s+/g, '')}`;

                  return (
                    <article
                      key={t.id}
                      className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-2"
                    >
                      <h4 className="text-sm sm:text-base font-semibold text-[#002147]">
                        {t.nombre_mostrado}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600">
                        {t.direccion} · {t.codigo_postal} {t.localidad}
                      </p>
                      <p className="text-xs text-slate-500">
                        {t.horario.resumen}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                        <a
                          href={cleanTel}
                          onClick={() =>
                            trackPhoneClick(
                              '/servicios-empresas',
                              `empresas_store_${t.id}`
                            )
                          }
                          className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-medium text-[#002147] hover:text-[#0C65A1] tabular-nums"
                        >
                          <Phone
                            className="w-3.5 h-3.5 text-[#0C65A1] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{t.telefonos_mostrados}</span>
                        </a>
                        <a
                          href={storeUrl}
                          onClick={(e) => onNavigate(storeUrl, e)}
                          className="inline-flex items-center gap-1 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline shrink-0"
                        >
                          <span>Ver ficha de tienda →</span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            {/* Columna derecha: Formulario cualificador B2B */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/ositos/osito-lavanderia.webp"
                    alt=""
                    aria-hidden="true"
                    width={56}
                    height={56}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 object-contain mix-blend-multiply shrink-0"
                  />
                  <p className="text-xs sm:text-sm font-semibold text-[#0C65A1] flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Solicitud B2B sin compromiso · WhatsApp directo</span>
                  </p>
                </div>
                <h3 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em]">
                  Prepara tu consulta de empresa para Mimo
                </h3>
                <p className="text-sm text-slate-600 leading-[1.65]">
                  Indícanos tu sector, el tipo de prendas y cómo prefieres organizar la entrega para enviárselo estructurado a Mimo y darte una valoración ajustada a tu rotación.
                </p>
              </div>

              <form onSubmit={handlePrepareQuote} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="emp-nombre"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      Nombre o empresa *
                    </label>
                    <input
                      id="emp-nombre"
                      type="text"
                      required
                      autoComplete="organization"
                      aria-required="true"
                      aria-invalid={Boolean(errorMsg && !nombreEmpresa.trim())}
                      aria-describedby={errorMsg ? 'emp-error-msg' : undefined}
                      value={nombreEmpresa}
                      onChange={(e) => {
                        setNombreEmpresa(e.target.value);
                        setPreparedReady(false);
                      }}
                      placeholder="Ej.: Peluquería X / Clínica Y"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-base lg:text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="emp-telefono"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      Teléfono *
                    </label>
                    <input
                      id="emp-telefono"
                      type="tel"
                      inputMode="tel"
                      required
                      autoComplete="tel"
                      aria-required="true"
                      aria-invalid={Boolean(errorMsg && !telefono.trim())}
                      aria-describedby={errorMsg ? 'emp-error-msg' : undefined}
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

                <div>
                  <label
                    htmlFor="emp-sector"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    Sector de tu negocio
                  </label>
                  <select
                    id="emp-sector"
                    value={sector}
                    onChange={(e) => {
                      setSector(e.target.value);
                      setPreparedReady(false);
                    }}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-base lg:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  >
                    {SECTORES_FORMULARIO.map((op) => (
                      <option key={op} value={op}>
                        {op}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="emp-entrega"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      ¿Cómo prefieres entregar y recoger?
                    </label>
                    <select
                      id="emp-entrega"
                      value={modalidadEntrega}
                      onChange={(e) => {
                        setModalidadEntrega(e.target.value);
                        setPreparedReady(false);
                      }}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-base lg:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                    >
                      {MODALIDADES_ENTREGA_B2B.map((op) => (
                        <option key={op} value={op}>
                          {op}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="emp-frecuencia"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      Frecuencia aproximada
                    </label>
                    <select
                      id="emp-frecuencia"
                      value={frecuencia}
                      onChange={(e) => {
                        setFrecuencia(e.target.value);
                        setPreparedReady(false);
                      }}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-base lg:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                    >
                      {FRECUENCIAS_B2B.map((op) => (
                        <option key={op} value={op}>
                          {op}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="emp-detalles"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    Prendas, volumen aproximado o barrio en Vigo (opcional)
                  </label>
                  <textarea
                    id="emp-detalles"
                    rows={2}
                    value={detalles}
                    onChange={(e) => {
                      setDetalles(e.target.value);
                      setPreparedReady(false);
                    }}
                    placeholder="Ej.: Unas 40 toallas semanales y 6 capas en zona As Travesas / Centro..."
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-base lg:text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  />
                </div>

                <div className="space-y-1 pt-1">
                  <label className="flex items-start gap-3 min-h-[44px] py-1.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={facturaCif}
                      onChange={(e) => {
                        setFacturaCif(e.target.checked);
                        setPreparedReady(false);
                      }}
                      className="mt-1 h-4 w-4 rounded border-slate-300 text-[#0C65A1] focus:ring-[#0C65A1] shrink-0"
                    />
                    <span>Necesito factura mensual agrupada con CIF</span>
                  </label>

                  <label className="flex items-start gap-3 min-h-[44px] py-1.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aceptoPrivacidad}
                      aria-invalid={Boolean(errorMsg && !aceptoPrivacidad)}
                      aria-describedby={errorMsg ? 'emp-error-msg' : undefined}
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
                </div>

                {errorMsg && (
                  <p
                    id="emp-error-msg"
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
                    Preparar consulta de empresa para Mimo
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
                            '/servicios-empresas',
                            'empresas_quote_form',
                            {
                              service_id: 'servicios-empresas',
                            }
                          )
                        }
                        className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm py-3 px-5 rounded-full transition-colors sm:whitespace-nowrap focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:ring-offset-2"
                      >
                        <MessageCircle
                          className="w-4 h-4 shrink-0"
                          aria-hidden="true"
                        />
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
                            <Copy
                              className="w-4 h-4 shrink-0"
                              aria-hidden="true"
                            />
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
          </div>
        </div>
      </section>

      {/* 6. Enrutamiento limpio a otras áreas profesionales */}
      <section
        aria-labelledby="rutas-b2b-heading"
        className="py-12 sm:py-16 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-1.5">
            <h2
              id="rutas-b2b-heading"
              className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em]"
            >
              ¿Buscas gestión para pisos turísticos, limpieza de oficinas o tapicerías de tu local?
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Para mantener una atención especializada en cada necesidad empresarial, dispones de páginas dedicadas por área:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <a
              href="/limpieza-apartamentos-turisticos-vigo"
              onClick={(e) =>
                onNavigate('/limpieza-apartamentos-turisticos-vigo', e)
              }
              className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 hover:border-[#0C65A1] transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#0C65A1]">
                  Viviendas vacacionales
                </p>
                <p className="font-editorial-display text-lg font-medium text-[#002147] leading-snug">
                  Limpieza y lencería para apartamentos turísticos en Vigo
                </p>
              </div>
              <span className="inline-flex items-center gap-1 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1]">
                <span>Ir a Apartamentos turísticos</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>

            <a
              href="/limpieza-profesional-vigo"
              onClick={(e) => onNavigate('/limpieza-profesional-vigo', e)}
              className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 hover:border-[#0C65A1] transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#0C65A1]">
                  Espacios y locales
                </p>
                <p className="font-editorial-display text-lg font-medium text-[#002147] leading-snug">
                  Limpieza profesional de oficinas, comunidades y clínicas
                </p>
              </div>
              <span className="inline-flex items-center gap-1 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1]">
                <span>Ir a Limpieza profesional</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>

            <a
              href="/limpieza-sofas-vigo"
              onClick={(e) => onNavigate('/limpieza-sofas-vigo', e)}
              className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 hover:border-[#0C65A1] transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-medium text-[#0C65A1]">
                  Salas de espera
                </p>
                <p className="font-editorial-display text-lg font-medium text-[#002147] leading-snug">
                  Limpieza in situ de sofás, sillones y sillas tapizadas
                </p>
              </div>
              <span className="inline-flex items-center gap-1 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1]">
                <span>Ver sofás y tapicerías</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 7. Preguntas frecuentes B2B en columna única editorial */}
      <section
        id="preguntas-frecuentes-empresas"
        aria-labelledby="faq-empresas-heading"
        className="py-12 sm:py-16 lg:py-22 bg-[#FAF9F6]"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="mb-8 space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Dudas frecuentes de empresas y autónomos
              </p>
              <h2
                id="faq-empresas-heading"
                className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Preguntas frecuentes sobre nuestro servicio de lavandería para empresas en Vigo
              </h2>
              <p className="text-sm text-slate-600 leading-[1.65]">
                Sin letra pequeña ni compromisos genéricos: si tu negocio tiene particularidades de tejido, volumen o recogida, consúltalo directamente con Mimo por WhatsApp.
              </p>
            </div>

            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {SERVICIO_EMPRESAS_B2B_DATA.preguntasFrecuentes.map((faq) => (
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

          <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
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
                onClick={() =>
                  trackPhoneClick('/servicios-empresas', 'empresas_footer_tel')
                }
                className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-sm px-4 py-2 rounded-full transition-colors whitespace-nowrap"
              >
                <Phone
                  className="w-4 h-4 text-[#0C65A1] shrink-0"
                  aria-hidden="true"
                />
                <span className="tabular-nums">{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
