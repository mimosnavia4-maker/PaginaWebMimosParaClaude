import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  MessageCircle,
  Phone,
  Ruler,
  Truck,
} from 'lucide-react';
import { SERVICIO_ALFOMBRAS_DATA } from '../data/servicePagesData';
import {
  CONTACT_INFO,
  IMAGES,
  TIENDAS_PROPIAS,
  ZONAS_SERVICIO,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';
import { PageHeroLight } from './PageHeroLight';

interface CarpetCleaningPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const STORE_DETAIL_HREFS: Record<string, string> = {
  'as-teixugueiras': '/tienda-mimos-navia-vigo',
  'gregorio-espino': '/tienda-mimos-gregorio-espino-vigo',
  'rua-venezuela': '/tienda-mimos-venezuela-vigo',
};

const COMARCA_LOCALIDADES = new Set([
  'Redondela',
  'Gondomar',
  'Ponteareas',
  'O Porriño',
  'Mos',
  'Nigrán',
]);

function parseMeasureMeters(raw: string): number | null {
  const cleaned = raw.trim().replace(',', '.').replace(/[^\d.]/g, '');
  if (!cleaned) return null;
  const val = Number.parseFloat(cleaned);
  if (!Number.isFinite(val) || val <= 0) return null;
  // Si el usuario introduce centímetros (p. ej. 240), convertimos a metros (2.40)
  const meters = val > 20 ? val / 100 : val;
  if (meters < 0.2 || meters > 15) return null;
  return meters;
}

export const CarpetCleaningPage: React.FC<CarpetCleaningPageProps> = ({
  onNavigate,
}) => {
  const [localidad, setLocalidad] = useState('Vigo');
  const [servicioSolicitado, setServicioSolicitado] = useState(
    'Limpieza e higienización de alfombra'
  );
  const [formaAlfombra, setFormaAlfombra] = useState<'rectangular' | 'redonda'>(
    'rectangular'
  );
  const [largo, setLargo] = useState('');
  const [ancho, setAncho] = useState('');
  const [diametro, setDiametro] = useState('');
  const [tieneFlecos, setTieneFlecos] = useState(false);
  const [tipoFibra, setTipoFibra] = useState('No estoy seguro / Sin etiqueta');
  const [modalidadEntrega, setModalidadEntrega] = useState(
    'Quiero consultar recogida y entrega a domicilio'
  );
  const [observaciones, setObservaciones] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');

  const [mobileSpecsTab, setMobileSpecsTab] = useState<'tipos' | 'medir' | 'flecos'>(
    'tipos'
  );
  const [mobileLogisticsTab, setMobileLogisticsTab] = useState<
    'factores' | 'entrega' | 'plazos'
  >('factores');
  const [mobileCareExpanded, setMobileCareExpanded] = useState(false);

  const parsedLargo = useMemo(() => parseMeasureMeters(largo), [largo]);
  const parsedAncho = useMemo(() => parseMeasureMeters(ancho), [ancho]);
  const parsedDiametro = useMemo(() => parseMeasureMeters(diametro), [diametro]);

  const invalidMeasureNotice = useMemo(() => {
    if (formaAlfombra === 'redonda') {
      return diametro.trim().length > 0 && parsedDiametro === null;
    }
    return (
      (largo.trim().length > 0 && parsedLargo === null) ||
      (ancho.trim().length > 0 && parsedAncho === null)
    );
  }, [formaAlfombra, diametro, parsedDiametro, largo, parsedLargo, ancho, parsedAncho]);

  const estimatedAreaM2 = useMemo(() => {
    if (formaAlfombra === 'redonda') {
      if (!parsedDiametro) return null;
      return Math.PI * (parsedDiametro / 2) ** 2;
    }
    if (!parsedLargo || !parsedAncho) return null;
    return parsedLargo * parsedAncho;
  }, [formaAlfombra, parsedDiametro, parsedLargo, parsedAncho]);

  const formattedNormalizedMeasure = useMemo(() => {
    if (formaAlfombra === 'redonda' && parsedDiametro) {
      return `Ø ${parsedDiametro.toFixed(2).replace('.', ',')} m`;
    }
    if (formaAlfombra === 'rectangular' && parsedLargo && parsedAncho) {
      return `${parsedLargo.toFixed(2).replace('.', ',')} × ${parsedAncho
        .toFixed(2)
        .replace('.', ',')} m`;
    }
    return null;
  }, [formaAlfombra, parsedDiametro, parsedLargo, parsedAncho]);

  const buildCarpetWhatsAppMessage = () => {
    let medidasTexto = 'pendientes de medir';
    if (formaAlfombra === 'redonda') {
      medidasTexto = parsedDiametro
        ? `Redonda · ${parsedDiametro.toFixed(2).replace('.', ',')} m de diámetro`
        : diametro.trim()
          ? `Redonda · ${diametro.trim()} de diámetro`
          : 'Redonda (diámetro pendiente de medir)';
    } else if (parsedLargo && parsedAncho) {
      medidasTexto = `${parsedLargo.toFixed(2).replace('.', ',')} × ${parsedAncho
        .toFixed(2)
        .replace('.', ',')} m`;
    } else if (largo.trim() && ancho.trim()) {
      medidasTexto = `${largo.trim()} x ${ancho.trim()}`;
    } else if (largo.trim() || ancho.trim()) {
      medidasTexto = largo.trim() || ancho.trim();
    }

    const extraSuperficie = estimatedAreaM2
      ? ` (aprox. ${estimatedAreaM2.toFixed(2).replace('.', ',')} m²)`
      : '';

    const lines = [
      'Hola, Mimo. Quiero solicitar la valoración de una alfombra.',
      `Servicio solicitado: ${servicioSolicitado}`,
      `Localidad: ${localidad}`,
      `Medidas aproximadas: ${medidasTexto}${extraSuperficie}${tieneFlecos ? ' · Con flecos' : ''}`,
      `Tipo de alfombra / material: ${tipoFibra}`,
      `Preferencia de entrega/recogida: ${modalidadEntrega}`,
    ];
    if (observaciones.trim()) {
      lines.push(`Estado, manchas o reparación a tener en cuenta: ${observaciones.trim()}`);
    }
    lines.push(
      'A continuación te envío en este chat fotos de la alfombra (y del reverso si es posible) para que puedas valorarla.'
    );
    return lines.join('\n');
  };

  const whatsappUrl = buildMimoWhatsAppUrl(buildCarpetWhatsAppMessage());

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

  const handleCopy = async () => {
    const message = buildCarpetWhatsAppMessage();
    let copiedOk = false;
    try {
      if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(message);
        copiedOk = true;
      }
    } catch {
      copiedOk = false;
    }

    if (!copiedOk) {
      copiedOk = copyWithTextareaFallback(message);
    }

    setCopyStatus(copiedOk ? 'copied' : 'fallback');
    setTimeout(() => setCopyStatus('idle'), 3500);
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const applyQuickPreset = (preset: {
    largo?: string;
    ancho?: string;
    diametro?: string;
  }) => {
    if (formaAlfombra === 'redonda') {
      setDiametro(preset.diametro ?? '');
    } else {
      setLargo(preset.largo ?? '');
      setAncho(preset.ancho ?? '');
    }
  };

  const isComarca = COMARCA_LOCALIDADES.has(localidad) || localidad === 'Otra localidad del área de Vigo';

  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="font-editorial-body focus:outline-hidden bg-white text-slate-800"
    >
      {/* 1. CABECERA LUMINOSA EDITORIAL + MOBILE-FIRST */}
      <PageHeroLight
        editorial
        compactMobile
        breadcrumbs={[
          { label: 'Inicio', href: '/' },
          { label: 'Servicios', href: '/#servicios' },
          { label: 'Limpieza de alfombras en Vigo' },
        ]}
        onNavigate={onNavigate}
        kicker="Servicio especializado en Vigo · Taller especialista colaborador"
        title={SERVICIO_ALFOMBRAS_DATA.h1}
        mobileDescription="Recogemos tu alfombra en Vigo o en nuestras 3 tiendas propias para lavado y secado completo con taller especialista colaborador (sin lavado húmedo en casa)."
        description={SERVICIO_ALFOMBRAS_DATA.subtituloCabecera}
        note={SERVICIO_ALFOMBRAS_DATA.aclaracionDomicilio}
        whatsappHref={whatsappUrl}
        whatsappLabel="Consultar con Mimo por WhatsApp"
        onWhatsAppClick={() =>
          trackWhatsAppClick('/limpieza-alfombras-vigo', 'service_detail', {
            service_id: 'limpieza-alfombras',
          })
        }
        secondaryAction={{
          label: 'Presupuestar o pedir recogida',
          href: '#presupuestar-alfombra',
          icon: <Truck className="w-4 h-4 shrink-0" aria-hidden="true" />,
          isInternalRoute: false,
        }}
        image={{
          src: IMAGES.alfombrasMimos,
          srcSet: '/alfombras-mimos-640w.webp 640w, /alfombras-mimos.webp 1024w',
          sizes: '(max-width: 1023px) 100vw, 42vw',
          alt: 'Revisión y medición profesional de una alfombra de lana con cinta métrica en Tintorería Mimos Vigo',
          caption:
            'Valoración individualizada según medidas, tipo de fibra, reverso y estado de cada alfombra.',
          fallbackTitle: 'Limpieza de alfombras en Vigo',
          fallbackSubtitle: 'Recepción en 3 tiendas propias y recogida concertada a domicilio',
        }}
        extraContent={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs font-medium text-slate-600">
            <button
              type="button"
              onClick={() => {
                setMobileSpecsTab('medir');
                scrollToSection('tipos-y-medidas');
              }}
              className="inline-flex items-center min-h-[44px] hover:text-[#0C65A1] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              Cómo medir tu alfombra ↓
            </button>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="/reparacion-alfombras-vigo"
              onClick={(e) => onNavigate('/reparacion-alfombras-vigo', e)}
              className="inline-flex items-center gap-1 min-h-[44px] hover:text-[#0C65A1] underline-offset-4 hover:underline transition-colors"
            >
              <span>¿Flecos o bordes sueltos? Ver reparación</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        }
      />

      {/* 2. CÓMO FUNCIONA, EN 4 PASOS (Un único bloque DOM para móvil + escritorio) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-6 sm:mb-10 space-y-1.5">
            <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
              Proceso claro de principio a fin
            </p>
            <h2 className="font-editorial-display text-[1.7rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] leading-[1.15] text-balance">
              Cómo funciona nuestro servicio de limpieza de alfombras en 4 pasos
            </h2>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-8 divide-y divide-slate-200/80 md:divide-y-0 border-y md:border-y-0 border-slate-200/80">
            {SERVICIO_ALFOMBRAS_DATA.pasosComoFunciona.map((paso) => (
              <li
                key={paso.num}
                className="py-4 md:py-0 md:pt-5 md:border-t md:border-slate-200/90 flex md:block items-start gap-3.5 md:space-y-2"
              >
                <span className="font-editorial-display text-2xl md:text-3xl font-normal text-[#0C65A1] md:block tabular-nums shrink-0 leading-none pt-0.5 md:pt-0">
                  {paso.num}
                </span>
                <div className="space-y-1">
                  <h3 className="text-[15px] md:text-base lg:text-lg font-semibold text-[#002147] leading-snug">
                    {paso.titulo}
                  </h3>
                  <p className="text-sm text-slate-600 leading-[1.6] md:leading-[1.65]">
                    {paso.descripcion}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. QUÉ ALFOMBRAS VALORAMOS + CÓMO MEDIR + REPARACIÓN (Un único DOM sin H2 duplicados) */}
      <section
        id="tipos-y-medidas"
        className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 md:space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1] mb-1.5">
              Cuidado por fibra y medidas
            </p>
            <h2 className="font-editorial-display text-[1.7rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] leading-[1.15] text-balance">
              Qué tipos de alfombras valoramos, cómo medirlas y reparación
            </h2>
          </div>

          {/* Pestañas solo móviles para alternar vista sin duplicar ni desmontar contenido SEO */}
          <div
            role="tablist"
            aria-label="Detalles de limpieza y medición de alfombras"
            className="md:hidden grid grid-cols-3 border-b border-slate-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileSpecsTab === 'tipos'}
              onClick={() => setMobileSpecsTab('tipos')}
              className={`min-h-[44px] px-1 py-2.5 text-xs font-medium text-center border-b-2 -mb-px transition-colors cursor-pointer ${
                mobileSpecsTab === 'tipos'
                  ? 'border-[#002147] text-[#002147] font-semibold'
                  : 'border-transparent text-slate-600 hover:text-[#002147]'
              }`}
            >
              Tipos (5)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileSpecsTab === 'medir'}
              onClick={() => setMobileSpecsTab('medir')}
              className={`min-h-[44px] px-1 py-2.5 text-xs font-medium text-center border-b-2 -mb-px transition-colors cursor-pointer ${
                mobileSpecsTab === 'medir'
                  ? 'border-[#002147] text-[#002147] font-semibold'
                  : 'border-transparent text-slate-600 hover:text-[#002147]'
              }`}
            >
              Cómo medir
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileSpecsTab === 'flecos'}
              onClick={() => setMobileSpecsTab('flecos')}
              className={`min-h-[44px] px-1 py-2.5 text-xs font-medium text-center border-b-2 -mb-px transition-colors cursor-pointer ${
                mobileSpecsTab === 'flecos'
                  ? 'border-[#002147] text-[#002147] font-semibold'
                  : 'border-transparent text-slate-600 hover:text-[#002147]'
              }`}
            >
              Flecos/bordes
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Bloque A: 5 tipos de alfombras */}
            <div
              className={`lg:col-span-7 ${
                mobileSpecsTab === 'tipos' ? 'block' : 'hidden md:block'
              }`}
            >
              <div className="divide-y divide-slate-200/80 border-t border-b md:border-b-0 border-slate-200/80">
                {SERVICIO_ALFOMBRAS_DATA.tiposAlfombrasValoradas.map((tipo) => (
                  <article key={tipo.titulo} className="py-4 md:py-5 space-y-1.5">
                    <h3 className="text-[15px] md:text-base lg:text-lg font-semibold text-[#002147] flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#0C65A1] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{tipo.titulo}</span>
                    </h3>
                    <p className="text-sm text-slate-600 leading-[1.65] md:leading-[1.7] pl-6.5">
                      {tipo.descripcion}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            {/* Bloque B: Cómo medirla (Mini guía luminosa) */}
            <aside
              className={`lg:col-span-5 ${
                mobileSpecsTab === 'medir' ? 'block' : 'hidden md:block'
              }`}
            >
              <div className="rounded-2xl border border-[#0C65A1]/20 bg-[#F4F9FE] p-5 sm:p-7 space-y-4 sm:space-y-5">
                <div className="flex items-center gap-2 text-[#0C65A1]">
                  <Ruler className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" aria-hidden="true" />
                  <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.06em]">
                    Mini guía práctica de medición
                  </span>
                </div>

                <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] leading-snug">
                  {SERVICIO_ALFOMBRAS_DATA.guiaComoMedir.titulo}
                </h3>

                <p className="text-sm text-slate-600 leading-[1.65]">
                  {SERVICIO_ALFOMBRAS_DATA.guiaComoMedir.introduccion}
                </p>

                {/* Diagrama Visual Rectangular + Redonda */}
                <div className="p-4 sm:p-5 rounded-2xl bg-white border border-slate-200/80 space-y-3">
                  <div className="grid grid-cols-12 gap-3 items-center">
                    <div className="col-span-7">
                      <div className="aspect-[3/2] rounded-xl border border-dashed border-[#0C65A1] bg-[#F4F9FE] flex flex-col items-center justify-center p-2.5 sm:p-3 text-center">
                        <span className="text-[10px] sm:text-[11px] font-mono font-semibold text-[#0C65A1] uppercase">
                          Largo (ej. 2,40 m) →
                        </span>
                        <span className="text-[11px] sm:text-xs font-semibold text-[#002147] mt-1">
                          Cuerpo sin flecos
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-mono text-slate-600 mt-1">
                          ↑ Ancho (1,70 m)
                        </span>
                      </div>
                    </div>
                    <div className="col-span-5 flex flex-col items-center">
                      <div className="w-[76px] h-[76px] sm:w-24 sm:h-24 rounded-full border border-dashed border-[#0C65A1] bg-[#F4F9FE] flex flex-col items-center justify-center p-1.5 sm:p-2 text-center">
                        <span className="text-[10px] font-mono font-semibold text-[#0C65A1]">
                          ← Ø →
                        </span>
                        <span className="text-[10px] sm:text-[11px] font-semibold text-[#002147]">
                          1,60 m
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-600 mt-1.5">
                        Redonda
                      </span>
                    </div>
                  </div>
                  <p className="text-xs font-mono text-[#002147] font-medium text-center pt-1">
                    {SERVICIO_ALFOMBRAS_DATA.guiaComoMedir.ejemploPractico}
                  </p>
                </div>

                <ol className="space-y-2 text-xs lg:text-sm text-slate-700 leading-relaxed">
                  {SERVICIO_ALFOMBRAS_DATA.guiaComoMedir.pasos.map((p, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-mono font-semibold text-[#0C65A1] shrink-0">
                        0{idx + 1}.
                      </span>
                      <span>{p}</span>
                    </li>
                  ))}
                </ol>

                <button
                  type="button"
                  onClick={() => scrollToSection('presupuestar-alfombra')}
                  className="md:hidden w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-full bg-[#002147] text-white text-xs font-semibold px-4 py-2.5 cursor-pointer"
                >
                  <span>Meter mis medidas abajo</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </aside>
          </div>

          {/* Bloque C: Reparación y restauración de alfombras con Osito */}
          <div
            className={`rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 sm:p-8 lg:p-10 ${
              mobileSpecsTab === 'flecos' ? 'block' : 'hidden md:block'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/ositos/osito-arreglo-alfombras.webp"
                    alt=""
                    aria-hidden="true"
                    width={52}
                    height={52}
                    className="w-12 h-12 sm:w-13 sm:h-13 object-contain mix-blend-multiply shrink-0"
                  />
                  <p className="text-[11px] sm:text-xs font-medium uppercase tracking-[0.06em] text-[#0C65A1]">
                    {SERVICIO_ALFOMBRAS_DATA.reparacionYRestauracion.subtitulo}
                  </p>
                </div>
                <h3 className="font-editorial-display text-xl sm:text-2xl lg:text-[2rem] font-medium text-[#002147] tracking-[-0.015em] leading-[1.18]">
                  {SERVICIO_ALFOMBRAS_DATA.reparacionYRestauracion.titulo}
                </h3>
                <p className="text-sm lg:text-base text-slate-600 leading-[1.65] lg:leading-[1.7]">
                  {SERVICIO_ALFOMBRAS_DATA.reparacionYRestauracion.descripcion}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1 text-xs lg:text-sm text-slate-700">
                  {SERVICIO_ALFOMBRAS_DATA.reparacionYRestauracion.trabajos.map(
                    (trabajo) => (
                      <li key={trabajo} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{trabajo}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>

              <div className="lg:col-span-4 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 space-y-3">
                <p className="text-xs lg:text-sm text-slate-600 leading-relaxed">
                  {SERVICIO_ALFOMBRAS_DATA.reparacionYRestauracion.comoSolicitarlo}
                </p>
                <a
                  href={SERVICIO_ALFOMBRAS_DATA.reparacionYRestauracion.whatsappReparacionUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick('/limpieza-alfombras-vigo', 'service_detail_repair', {
                      service_id: 'reparacion-alfombras',
                    })
                  }
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-xs lg:text-sm px-4 py-3 rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enviar fotos de borde o fleco</span>
                </a>
                <a
                  href="/reparacion-alfombras-vigo"
                  onClick={(e) => onNavigate('/reparacion-alfombras-vigo', e)}
                  className="w-full min-h-[46px] inline-flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-xs sm:text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Ir a reparación de alfombras</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FACTORES DEL PRESUPUESTO, PUNTOS DE ENTREGA Y PLAZOS (Un único DOM sin H2 duplicados) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 md:space-y-12">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1] mb-1.5">
              Valoración personalizada con Mimo · Sin tarifas estándar cerradas
            </p>
            <h2 className="font-editorial-display text-[1.7rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] mb-2.5 text-balance">
              ¿De qué depende el presupuesto, dónde entregamos y plazos?
            </h2>
            <p className="text-sm lg:text-base text-slate-600 leading-[1.65] md:leading-[1.7]">
              Cada alfombra es diferente en tamaño, peso y composición. Nuestro equipo valora seis criterios antes de confirmar el presupuesto exacto.
            </p>
          </div>

          {/* Pestañas móviles de 1 toque */}
          <div
            role="tablist"
            aria-label="Presupuesto y logística de entrega de alfombras"
            className="md:hidden grid grid-cols-3 border-b border-slate-200"
          >
            <button
              type="button"
              role="tab"
              aria-selected={mobileLogisticsTab === 'factores'}
              onClick={() => setMobileLogisticsTab('factores')}
              className={`min-h-[44px] px-1 py-2.5 text-xs font-medium text-center border-b-2 -mb-px transition-colors cursor-pointer ${
                mobileLogisticsTab === 'factores'
                  ? 'border-[#002147] text-[#002147] font-semibold'
                  : 'border-transparent text-slate-600 hover:text-[#002147]'
              }`}
            >
              Precio (6)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileLogisticsTab === 'entrega'}
              onClick={() => setMobileLogisticsTab('entrega')}
              className={`min-h-[44px] px-1 py-2.5 text-xs font-medium text-center border-b-2 -mb-px transition-colors cursor-pointer ${
                mobileLogisticsTab === 'entrega'
                  ? 'border-[#002147] text-[#002147] font-semibold'
                  : 'border-transparent text-slate-600 hover:text-[#002147]'
              }`}
            >
              Recogida/Tiendas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobileLogisticsTab === 'plazos'}
              onClick={() => setMobileLogisticsTab('plazos')}
              className={`min-h-[44px] px-1 py-2.5 text-xs font-medium text-center border-b-2 -mb-px transition-colors cursor-pointer ${
                mobileLogisticsTab === 'plazos'
                  ? 'border-[#002147] text-[#002147] font-semibold'
                  : 'border-transparent text-slate-600 hover:text-[#002147]'
              }`}
            >
              Plazos y fotos
            </button>
          </div>

          {/* Bloque A: 6 factores del presupuesto */}
          <div className={mobileLogisticsTab === 'factores' ? 'block' : 'hidden md:block'}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 md:gap-x-8 md:gap-y-7 divide-y divide-slate-200/80 md:divide-y-0 border-y md:border-y-0 border-slate-200/80">
              {SERVICIO_ALFOMBRAS_DATA.factoresPresupuesto.map((item) => (
                <article
                  key={item.factor}
                  className="py-3.5 md:py-0 md:pt-5 md:border-t md:border-slate-200/90 space-y-1.5"
                >
                  <h3 className="text-sm md:text-base font-semibold text-[#002147]">
                    {item.factor}
                  </h3>
                  <p className="text-xs md:text-sm text-slate-600 leading-relaxed md:leading-[1.65]">
                    {item.detalle}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Bloque B y C: Recogida/Tiendas y Plazos/Fotos */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:pt-8 md:border-t md:border-slate-200/80">
            <div
              className={`lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-7 space-y-4 ${
                mobileLogisticsTab === 'entrega' ? 'block' : 'hidden md:block'
              }`}
            >
              <div className="flex items-center gap-2.5 text-[#0C65A1]">
                <Truck className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]">
                  Dónde recogemos o recibimos tu alfombra
                </h3>
              </div>

              <div className="space-y-3 text-sm text-slate-600 leading-[1.65] md:leading-[1.7]">
                <p>
                  <strong className="font-semibold text-[#002147]">En tu propio domicilio:</strong>{' '}
                  {SERVICIO_ALFOMBRAS_DATA.dondeRecogemosORecibimos.domicilio}
                </p>
                <p>
                  <strong className="font-semibold text-[#002147]">
                    En nuestras {TIENDAS_PROPIAS.length} tiendas propias en Vigo:
                  </strong>{' '}
                  {SERVICIO_ALFOMBRAS_DATA.dondeRecogemosORecibimos.tiendasPropias}
                </p>
                <p>
                  <strong className="font-semibold text-[#002147]">
                    En puntos colaboradores:
                  </strong>{' '}
                  {SERVICIO_ALFOMBRAS_DATA.dondeRecogemosORecibimos.puntosColaboradores}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-200/70 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                {TIENDAS_PROPIAS.map((t) => {
                  const href = STORE_DETAIL_HREFS[t.id] || '/zonas/vigo';
                  return (
                    <a
                      key={t.id}
                      href={href}
                      onClick={(e) => onNavigate(href, e)}
                      className="group p-3.5 rounded-xl bg-[#FAF9F6] border border-slate-200/80 hover:border-[#0C65A1] transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <p className="font-semibold text-[#002147] group-hover:text-[#0C65A1] transition-colors">
                          {t.nombre_mostrado}
                        </p>
                        <p className="text-slate-600 mt-0.5">{t.direccion}</p>
                        <p className="text-slate-600 mt-0.5">{t.horario.resumen}</p>
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#0C65A1] mt-2">
                        <span>Ver tienda</span>
                        <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div
              className={`lg:col-span-5 space-y-5 sm:space-y-6 ${
                mobileLogisticsTab === 'plazos' ? 'block' : 'hidden md:block'
              }`}
            >
              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-7">
                <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147] mb-2">
                  Plazos de limpieza y entrega
                </h3>
                <p className="text-sm text-slate-600 leading-[1.65] md:leading-[1.7]">
                  {SERVICIO_ALFOMBRAS_DATA.plazosExplicacion}
                </p>
              </div>

              <div className="rounded-2xl border border-[#0C65A1]/20 bg-[#F4F9FE] p-5 sm:p-7">
                <div className="flex items-center gap-2 text-[#0C65A1] mb-2">
                  <Camera className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                    Revisión previa por foto en WhatsApp
                  </h3>
                </div>
                <p className="text-sm text-slate-600 leading-[1.65] md:leading-[1.7]">
                  Cuando abras el chat con Mimo, envíanos una foto general de la alfombra, una del reverso (o etiqueta si la tiene) y de las manchas que te preocupen. Así podemos orientarte fielmente antes de desplazarte o programar la recogida.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CUIDADO EN CASA Y MANCHAS (Plegable en móvil para llegar antes al presupuestador) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-6 sm:mb-10">
            <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1] mb-1.5">
              Recomendaciones prácticas de conservación
            </p>
            <h2 className="font-editorial-display text-[1.7rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] leading-[1.15] text-balance">
              Cuidado de tu alfombra en casa y cómo actuar ante manchas
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-4">
              <h3 className="text-base sm:text-lg font-semibold text-[#002147]">
                Mantenimiento doméstico básico
              </h3>
              <ul className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80 text-sm text-slate-600">
                {SERVICIO_ALFOMBRAS_DATA.cuidadoYManchas.consejosMantenimiento.map((c) => (
                  <li key={c} className="py-3.5 flex items-start gap-2.5 leading-[1.65]">
                    <CheckCircle2
                      className="w-4 h-4 text-[#0C65A1] shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => setMobileCareExpanded((v) => !v)}
                aria-expanded={mobileCareExpanded}
                className="lg:hidden w-full min-h-[44px] inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#FAF9F6] border border-slate-200 text-xs font-semibold text-[#002147] cursor-pointer"
              >
                <span>
                  {mobileCareExpanded
                    ? 'Ocultar advertencia sobre remedios caseros'
                    : 'Por qué evitar espumas caseras y nota de resultados'}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-[#0C65A1] transition-transform ${
                    mobileCareExpanded ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            <div
              className={`lg:col-span-6 space-y-5 ${
                mobileCareExpanded ? 'block' : 'hidden lg:block'
              }`}
            >
              <div className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 sm:p-7 space-y-2">
                <h3 className="text-base sm:text-lg font-semibold text-[#002147]">
                  Por qué evitar espumas universales o remedios caseros
                </h3>
                <p className="text-sm text-slate-600 leading-[1.7]">
                  {SERVICIO_ALFOMBRAS_DATA.cuidadoYManchas.porQueEvitarProductosDomesticos}
                </p>
              </div>

              <div className="rounded-2xl border border-amber-300/70 bg-[#FFFDF7] p-6 sm:p-7 text-sm text-slate-700 space-y-2">
                <div className="flex items-center gap-2 font-semibold text-[#002147]">
                  <AlertTriangle
                    className="w-4 h-4 text-amber-700 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Cuándo acudir y nota de transparencia</span>
                </div>
                <p className="leading-[1.7]">
                  {SERVICIO_ALFOMBRAS_DATA.cuidadoYManchas.cuandoAcudirYAdvertencia}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PRESUPUESTADOR TÁCTIL CON MIMO + OSITO ALFOMBRAS (#F4F9FE) */}
      <section
        id="presupuestar-alfombra"
        className="py-14 sm:py-20 bg-[#F4F9FE] text-[#002147] border-b border-slate-200/70"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left sm:text-center max-w-xl mx-auto mb-8">
            <div className="inline-flex items-center gap-3 mb-2">
              <img
                src="/images/ositos/osito-alfombras.webp"
                alt=""
                aria-hidden="true"
                width={52}
                height={52}
                className="w-13 h-13 object-contain mix-blend-multiply shrink-0"
              />
              <span className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
                WhatsApp directo · {CONTACT_INFO.whatsappNumber}
              </span>
            </div>
            <h2 className="font-editorial-display text-[1.85rem] sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.015em] mb-3 text-balance">
              Presupuestar mi alfombra con Mimo
            </h2>
            <p className="sm:hidden text-sm text-slate-600 leading-[1.65]">
              Indica tipo, medidas y localidad para abrir WhatsApp con el resumen listo; dentro del chat podrás adjuntar tus fotos.
            </p>
            <p className="hidden sm:block text-base text-slate-600 leading-[1.7]">
              Un enlace de WhatsApp solo admite texto: prepara aquí tus datos para abrir el chat con <strong className="font-medium text-[#002147]">Mimo</strong> y, una vez dentro, envíanos fotos de la alfombra y de las manchas para confirmar valoración y recogida.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 text-slate-900 p-5 sm:p-8 space-y-5">
            {/* Botones táctiles 1 toque: Qué necesitas */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">
                1. ¿Qué servicio necesitas?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {[
                  {
                    value: 'Limpieza e higienización de alfombra',
                    label: 'Solo limpieza',
                  },
                  {
                    value: 'Reparación de alfombra (flecos, bordes o descosidos)',
                    label: 'Solo reparación',
                  },
                  {
                    value: 'Limpieza + Reparación de alfombra',
                    label: 'Limpieza + Reparación',
                  },
                ].map((opt) => {
                  const active = servicioSolicitado === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setServicioSolicitado(opt.value)}
                      aria-pressed={active}
                      className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#002147] border-[#002147] text-white'
                          : 'bg-[#FAF9F6] border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {servicioSolicitado.startsWith('Reparación') && (
                <p className="text-xs text-slate-600 leading-relaxed pt-0.5">
                  Si tu consulta es solo para flecos, festón o bordes, también puedes ver ejemplos de daños y guía de 4 fotos en{' '}
                  <a
                    href="/reparacion-alfombras-vigo"
                    onClick={(e) => onNavigate('/reparacion-alfombras-vigo', e)}
                    className="font-medium text-[#0C65A1] hover:underline"
                  >
                    Reparación de alfombras →
                  </a>
                </p>
              )}
            </div>

            {/* Forma + Chips rápidos + Medidas con teclado numérico móvil */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-700">
                  2. Forma y medidas aproximadas
                </p>
                <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FAF9F6] border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setFormaAlfombra('rectangular')}
                    aria-pressed={formaAlfombra === 'rectangular'}
                    className={`min-h-[44px] px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      formaAlfombra === 'rectangular'
                        ? 'bg-[#002147] text-white'
                        : 'text-slate-600 hover:text-[#002147]'
                    }`}
                  >
                    Rectangular
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormaAlfombra('redonda')}
                    aria-pressed={formaAlfombra === 'redonda'}
                    className={`min-h-[44px] px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      formaAlfombra === 'redonda'
                        ? 'bg-[#002147] text-white'
                        : 'text-slate-600 hover:text-[#002147]'
                    }`}
                  >
                    Redonda
                  </button>
                </div>
              </div>

              {/* Atajos de 1 toque si el usuario está desde el móvil sin un metro delante */}
              <div className="flex flex-wrap items-center gap-2">
                {formaAlfombra === 'rectangular'
                  ? [
                      { label: 'No la medí aún', largo: '', ancho: '' },
                      { label: 'Pequeña (~1,50×1,00 m)', largo: '1,50', ancho: '1,00' },
                      { label: 'Salón (~2,40×1,70 m)', largo: '2,40', ancho: '1,70' },
                      { label: 'Grande (~3,00×2,00 m)', largo: '3,00', ancho: '2,00' },
                    ].map((preset) => {
                      const active = largo === preset.largo && ancho === preset.ancho;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => applyQuickPreset(preset)}
                          className={`min-h-[44px] px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0C65A1] bg-[#F4F9FE] text-[#002147]'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-[#0C65A1] hover:text-[#002147]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })
                  : [
                      { label: 'No la medí aún', diametro: '' },
                      { label: 'Ø 1,20 m', diametro: '1,20' },
                      { label: 'Ø 1,60 m', diametro: '1,60' },
                      { label: 'Ø 2,00 m', diametro: '2,00' },
                    ].map((preset) => {
                      const active = diametro === preset.diametro;
                      return (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => applyQuickPreset(preset)}
                          className={`min-h-[44px] px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'border-[#0C65A1] bg-[#F4F9FE] text-[#002147]'
                              : 'border-slate-200 bg-white text-slate-600 hover:border-[#0C65A1] hover:text-[#002147]'
                          }`}
                        >
                          {preset.label}
                        </button>
                      );
                    })}
              </div>

              {formaAlfombra === 'rectangular' ? (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="alf-largo"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Largo (metros o cm)
                    </label>
                    <input
                      id="alf-largo"
                      type="text"
                      inputMode="decimal"
                      value={largo}
                      onChange={(e) => setLargo(e.target.value)}
                      placeholder="Ej.: 2,40 o 240"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6] text-base sm:text-sm text-[#002147] placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="alf-ancho"
                      className="block text-xs font-medium text-slate-700 mb-1.5"
                    >
                      Ancho (metros o cm)
                    </label>
                    <input
                      id="alf-ancho"
                      type="text"
                      inputMode="decimal"
                      value={ancho}
                      onChange={(e) => setAncho(e.target.value)}
                      placeholder="Ej.: 1,70 o 170"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6] text-base sm:text-sm text-[#002147] placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label
                    htmlFor="alf-diametro"
                    className="block text-xs font-medium text-slate-700 mb-1.5"
                  >
                    Diámetro aproximado (metros o cm)
                  </label>
                  <input
                    id="alf-diametro"
                    type="text"
                    inputMode="decimal"
                    value={diametro}
                    onChange={(e) => setDiametro(e.target.value)}
                    placeholder="Ej.: 1,60 o 160"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6] text-base sm:text-sm text-[#002147] placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <label className="inline-flex items-center gap-2 min-h-[44px] text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={tieneFlecos}
                    onChange={(e) => setTieneFlecos(e.target.checked)}
                    className="w-4 h-4 rounded border-slate-300 text-[#0C65A1] focus:ring-[#0C65A1]"
                  />
                  <span>Tiene flecos en los extremos</span>
                </label>

                {estimatedAreaM2 && formattedNormalizedMeasure && (
                  <span className="font-mono font-medium text-[#0C65A1] bg-[#F4F9FE] px-3 py-1 rounded-full border border-[#0C65A1]/20 tabular-nums">
                    {formattedNormalizedMeasure} · aprox. {estimatedAreaM2.toFixed(2).replace('.', ',')} m²
                  </span>
                )}
              </div>

              {invalidMeasureNotice && (
                <p className="text-xs text-[#9E440E] bg-[#FAF9F6] border border-[#9E440E]/30 rounded-xl px-3 py-2">
                  Introduce un valor válido en metros (entre 0,20 y 15 m) o en centímetros (entre 21 y 1500 cm), o pulsa «No la medí aún».
                </p>
              )}
            </div>

            {/* Entrega en domicilio o tienda (1 toque) */}
            <div className="space-y-2">
              <p className="text-xs font-semibold text-slate-700">
                3. ¿Cómo prefieres entregarla?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {[
                  {
                    value: 'Quiero consultar recogida y entrega a domicilio',
                    label: 'Consultar recogida a domicilio',
                  },
                  {
                    value: 'La llevaré a una tienda propia Mimos en Vigo',
                    label: 'Llevarla a tienda Mimos en Vigo',
                  },
                ].map((opt) => {
                  const active = modalidadEntrega === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setModalidadEntrega(opt.value)}
                      aria-pressed={active}
                      className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#002147] border-[#002147] text-white'
                          : 'bg-[#FAF9F6] border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
              {isComarca && (
                <p className="text-xs text-slate-600 leading-relaxed">
                  En {localidad}, la recogida en domicilio depende de ruta e importe mínimo; si prefieres entregar en un punto colaborador, confirma antes con Mimo si ese comercio admite el tamaño de tu alfombra.
                </p>
              )}
            </div>

            {/* Material táctil 1 toque y Localidad */}
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  4. Material o tipo (si se conoce)
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {[
                    { value: 'No estoy seguro / Sin etiqueta', label: 'No lo sé / sin etiqueta' },
                    { value: 'Lana o fibras naturales', label: 'Lana / natural' },
                    { value: 'Sintética / Salón', label: 'Sintética / salón' },
                    { value: 'Pelo largo (tipo shaggy)', label: 'Pelo largo (shaggy)' },
                    { value: 'Oriental / Anudada / Delicada', label: 'Oriental / delicada' },
                  ].map((mat) => {
                    const active = tipoFibra === mat.value;
                    return (
                      <button
                        key={mat.value}
                        type="button"
                        onClick={() => setTipoFibra(mat.value)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer text-center flex items-center justify-center leading-snug ${
                          active
                            ? 'bg-[#002147] border-[#002147] text-white'
                            : 'bg-[#FAF9F6] border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                        }`}
                      >
                        {mat.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="alf-localidad"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  5. Localidad
                </label>
                <select
                  id="alf-localidad"
                  value={localidad}
                  onChange={(e) => setLocalidad(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6] text-base sm:text-sm font-medium text-[#002147] focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                >
                  {ZONAS_SERVICIO.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                  <option value="Otra localidad del área de Vigo">
                    Otra localidad (consultar cobertura)
                  </option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="alf-obs"
                className="block text-xs font-medium text-slate-700 mb-1.5"
              >
                Estado, manchas o disponibilidad horaria (opcional)
              </label>
              <input
                id="alf-obs"
                type="text"
                value={observaciones}
                onChange={(e) => setObservaciones(e.target.value)}
                placeholder="Ej.: Mancha de café y flecos algo sueltos. Disponible por las tardes."
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6] text-base sm:text-sm text-[#002147] placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
              />
            </div>

            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick('/limpieza-alfombras-vigo', 'service_detail_builder', {
                    service_id: 'limpieza-alfombras',
                  })
                }
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm sm:text-base py-3 px-6 rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Presupuestar mi alfombra en WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[48px] inline-flex items-center justify-center gap-1.5 border border-slate-300 bg-white hover:border-[#002147] px-5 py-3 rounded-full text-xs font-medium text-[#002147] cursor-pointer transition-colors"
              >
                {copyStatus === 'copied' ? (
                  <>
                    <Check className="w-4 h-4 text-[#13733B]" aria-hidden="true" />
                    <span>Mensaje copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>

            {copyStatus === 'fallback' && (
              <p role="status" aria-live="polite" className="text-xs text-[#9E440E] text-center">
                No pudimos copiar el texto automáticamente en este navegador; pulsa directamente el botón verde de WhatsApp para enviarlo.
              </p>
            )}

            <p className="text-xs text-slate-600 text-center leading-relaxed">
              El presupuesto queda confirmado una vez que Mimo revise medidas, características y fotos de tu alfombra en WhatsApp.
            </p>
          </div>
        </div>
      </section>

      {/* 7. PREGUNTAS FRECUENTES (Columna única editorial limpia, 100 % en el DOM para SEO) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1] mb-1.5">
              Resolvemos tus dudas antes de recoger tu alfombra
            </p>
            <h2 className="font-editorial-display text-[1.7rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] text-balance">
              Preguntas frecuentes sobre limpieza de alfombras en Vigo
            </h2>
          </div>

          <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
            {SERVICIO_ALFOMBRAS_DATA.preguntasFrecuentes.map((faq) => (
              <details key={faq.pregunta} className="group py-4 sm:py-5">
                <summary className="min-h-[44px] font-medium text-[#002147] cursor-pointer list-none flex items-center justify-between gap-4 text-[15px] sm:text-base">
                  <span>{faq.pregunta}</span>
                  <span className="text-[#0C65A1] text-xl font-light group-open:rotate-45 transition-transform shrink-0">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] text-slate-600 leading-[1.7] pr-6">
                  {faq.respuesta}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 8. ENLACES RELACIONADOS Y CIERRE (#FAF9F6, pb-28 móvil para evitar solapamiento con barra y bolita Mimo) */}
      <section className="pt-12 pb-28 sm:py-16 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] mb-6 sm:mb-8">
            Servicios relacionados en Vigo y área metropolitana
          </h2>

          <div className="divide-y divide-slate-200/80 md:divide-y-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:gap-8 mb-10 sm:mb-12">
            {SERVICIO_ALFOMBRAS_DATA.enlacesRelacionados.map((rel) => (
              <a
                key={rel.href}
                href={rel.href}
                onClick={(e) => onNavigate(rel.href, e)}
                className="py-4 md:py-0 md:pt-5 md:border-t md:border-slate-200/80 flex flex-col justify-between group transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <h3 className="text-base font-semibold text-[#002147] group-hover:text-[#0C65A1] transition-colors">
                      {rel.titulo}
                    </h3>
                    <ArrowUpRight className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                  </div>
                  <p className="text-sm text-slate-600 leading-[1.65]">
                    {rel.descripcion}
                  </p>
                </div>
              </a>
            ))}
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

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick('/limpieza-alfombras-vigo', 'service_detail_footer', {
                    service_id: 'limpieza-alfombras',
                  })
                }
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Presupuestar mi alfombra</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() => trackPhoneClick('/limpieza-alfombras-vigo', 'service_detail')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-sm px-5 py-3 rounded-full transition-colors tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                <span>{CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
