import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  Baby,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Droplets,
  ExternalLink,
  MessageCircle,
  Phone,
  Scissors,
  ShieldAlert,
  Shirt,
  Sparkles,
  Store,
  Truck,
  XCircle,
} from 'lucide-react';
import heroNoviaImg from '../assets/images/limpieza_vestido_novia_taller_1794727830953.webp';
import tejidosCeremoniaImg from '../assets/images/tejidos_ceremonia_pedreria_1794727830540.webp';
import comunionBautizoImg from '../assets/images/comunion_bautizo_lino_1794729699892.webp';
import fiestaChaqueImg from '../assets/images/fiesta_chaque_ceremonia_1794729700180.webp';
import { SERVICIO_NOVIA_CEREMONIA_DATA } from '../data/servicePagesData';
import {
  TIENDAS_PROPIAS,
  PUNTOS_COLABORADORES,
  RESENAS_REALES,
  CONTACT_INFO,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import {
  trackFormPrepared,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/analytics';
import { PageHeroLight } from './PageHeroLight';

interface BridalCeremonyPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const GARMENT_TYPES = [
  'Vestido de novia',
  'Vestido de fiesta o madrina',
  'Vestido o traje de Comunión',
  'Faldón o traje de Bautizo',
  'Chaqué o traje de novio / padrino',
  'Velo, cancán o complemento',
];

const MOMENT_OPTIONS = [
  'Después del evento (limpieza y conservación)',
  'Antes del evento (puesta a punto, vapor o arrugas de viaje)',
  'Prenda antigua o faldón heredado (tono amarillo / armario)',
];

const FABRIC_DETAILS = [
  'Capas de tul, organza o encaje',
  'Crepé, raso o mikado (liso o estructurado)',
  'Lino, batista, jaretas o puntillas',
  'Pedrería, perlas o lentejuelas',
  'Seda, gasa, muselina o tejido plisado',
  'Lana fría o tejido sastre de ceremonia',
  'No estoy seguro / Prefiero enviar foto',
];

const SOLUTION_OPTIONS = [
  'Bajos rozados o manchas visibles',
  'Solo repaso, vaporizado y planchado previo al evento',
  'Manchas antiguas o tono amarillento',
  'Limpieza + arreglo de costura (bajo, enganche, presilla o ajuste)',
];

const DELIVERY_POINTS = [
  ...TIENDAS_PROPIAS.map((t) => `${t.nombre_mostrado} (${t.direccion})`),
  ...PUNTOS_COLABORADORES.map(
    (p) =>
      `${p.localidad} — Punto colaborador ${p.nombre_comercio} (${p.direccion})`
  ),
  'Consultar recogida y entrega a domicilio con Mimo (sujeta a mínimo)',
];

const STORE_ROUTE_BY_ID: Record<string, string> = {
  'as-teixugueiras': '/tienda-mimos-navia-vigo',
  'gregorio-espino': '/tienda-mimos-gregorio-espino-vigo',
  'rua-venezuela': '/tienda-mimos-venezuela-vigo',
};

const SEWING_WORKSHOP_ADDRESSES = TIENDAS_PROPIAS.filter(
  (t) => t.id === 'gregorio-espino' || t.id === 'rua-venezuela'
)
  .map((t) => t.direccion)
  .join(' y ');

interface CategoryVisualMeta {
  image: string;
  alt: string;
  shortLabel: string;
  garmentOption: string;
  fabricOption: string;
  defaultMomentIdx: number;
  icon: React.ComponentType<{ className?: string }>;
}

const CATEGORY_VISUAL_META: Record<string, CategoryVisualMeta> = {
  novia: {
    image: heroNoviaImg,
    alt: 'Vestido de novia con encaje preparado para inspección y vaporizado artesanal en Tintorería Mimos Vigo',
    shortLabel: 'Novia, velos y colas',
    garmentOption: GARMENT_TYPES[0],
    fabricOption: FABRIC_DETAILS[0],
    defaultMomentIdx: 0,
    icon: Crown,
  },
  'madrina-fiesta': {
    image: fiestaChaqueImg,
    alt: 'Vestido verde esmeralda de madrina y fiesta en gasa de seda con pedrería junto a chaqué azul marino en taller artesanal',
    shortLabel: 'Madrina, fiesta e invitada',
    garmentOption: GARMENT_TYPES[1],
    fabricOption: FABRIC_DETAILS[4],
    defaultMomentIdx: 0,
    icon: Sparkles,
  },
  'comunion-bautizo': {
    image: comunionBautizoImg,
    alt: 'Faldón de bautizo y vestido de Primera Comunión en lino fino con jaretas, vainicas y puntillas sobre mesa de taller',
    shortLabel: 'Comunión y bautizo',
    garmentOption: GARMENT_TYPES[2],
    fabricOption: FABRIC_DETAILS[2],
    defaultMomentIdx: 1,
    icon: Baby,
  },
  'chaques-novio': {
    image: fiestaChaqueImg,
    alt: 'Chaqué azul marino de lana fría y chaleco de vestir junto a vestido de fiesta en perchas anchas de madera',
    shortLabel: 'Chaqués, novio y padrino',
    garmentOption: GARMENT_TYPES[4],
    fabricOption: FABRIC_DETAILS[5],
    defaultMomentIdx: 1,
    icon: Shirt,
  },
};

export const BridalCeremonyPage: React.FC<BridalCeremonyPageProps> = ({
  onNavigate,
}) => {
  const [activeMomentIdx, setActiveMomentIdx] = useState<number>(0);
  const [activeCategoryId, setActiveCategoryId] = useState<string>(
    SERVICIO_NOVIA_CEREMONIA_DATA.prendasTratadas[0].id
  );

  const [tipoPrenda, setTipoPrenda] = useState(GARMENT_TYPES[0]);
  const [momentoNecesidad, setMomentoNecesidad] = useState(MOMENT_OPTIONS[0]);
  const [tejidoDetalle, setTejidoDetalle] = useState(FABRIC_DETAILS[6]);
  const [solucionPrincipal, setSolucionPrincipal] = useState(
    SOLUTION_OPTIONS[0]
  );
  const [puntoEntrega, setPuntoEntrega] = useState(DELIVERY_POINTS[0]);
  const [observaciones, setObservaciones] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle'
  );
  const [consultNotice, setConsultNotice] = useState('');

  const [detailImgError, setDetailImgError] = useState(false);
  const [showcaseImgError, setShowcaseImgError] = useState<
    Record<string, boolean>
  >({});

  const garmentSelectRef = useRef<HTMLSelectElement | null>(null);
  const momentTabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleMomentTabKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const total = SERVICIO_NOVIA_CEREMONIA_DATA.momentosUso.length;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % total;
    else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + total) % total;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = total - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveMomentIdx(nextIdx);
      momentTabRefs.current[nextIdx]?.focus();
    }
  };

  const activeCategory =
    SERVICIO_NOVIA_CEREMONIA_DATA.prendasTratadas.find(
      (item) => item.id === activeCategoryId
    ) ?? SERVICIO_NOVIA_CEREMONIA_DATA.prendasTratadas[0];

  const activeCategoryMeta =
    CATEGORY_VISUAL_META[activeCategory.id] ?? CATEGORY_VISUAL_META.novia;

  const activeMoment =
    SERVICIO_NOVIA_CEREMONIA_DATA.momentosUso[activeMomentIdx] ??
    SERVICIO_NOVIA_CEREMONIA_DATA.momentosUso[0];

  const buildBridalWhatsAppMessage = () => {
    const lines = [
      'Hola, Mimo. Quiero consultar el cuidado de una prenda de ceremonia.',
      `Prenda: ${tipoPrenda}`,
      `Momento / necesidad: ${momentoNecesidad}`,
      `Tejido / detalle: ${tejidoDetalle}`,
      `Qué necesito resolver: ${solucionPrincipal}`,
      `Punto preferido: ${puntoEntrega}`,
    ];
    if (observaciones.trim()) {
      lines.push(`Notas adicionales: ${observaciones.trim()}`);
    }
    lines.push(
      'Te adjunto las 3 fotos recomendadas (vista completa, etiqueta/pedrería y detalle del bajo o mancha) para recibir orientación.'
    );
    return lines.join('\n');
  };

  const whatsappUrl = buildMimoWhatsAppUrl(buildBridalWhatsAppMessage());

  const handleCopy = async () => {
    try {
      if (
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== 'function'
      ) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(buildBridalWhatsAppMessage());
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 3000);
    } catch {
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 4500);
    }
  };

  const focusBuilderAndScroll = (notice: string) => {
    setConsultNotice(notice);
    const el = document.getElementById('consulta-vestido');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    garmentSelectRef.current?.focus({ preventScroll: true });
  };

  const selectMomentAndScroll = (momentIdx: number) => {
    setMomentoNecesidad(MOMENT_OPTIONS[momentIdx === 0 ? 1 : 0]);
    setSolucionPrincipal(SOLUTION_OPTIONS[momentIdx === 0 ? 1 : 0]);
    focusBuilderAndScroll(
      momentIdx === 0
        ? 'Consulta preparada para puesta a punto previa al evento.'
        : 'Consulta preparada para limpieza y bajos tras el evento.'
    );
  };

  const selectCategoryAndConsult = (categoryId: string) => {
    const meta =
      CATEGORY_VISUAL_META[categoryId] ?? CATEGORY_VISUAL_META.novia;
    setTipoPrenda(meta.garmentOption);
    setTejidoDetalle(meta.fabricOption);
    setMomentoNecesidad(MOMENT_OPTIONS[meta.defaultMomentIdx]);
    setSolucionPrincipal(
      meta.defaultMomentIdx === 1 ? SOLUTION_OPTIONS[1] : SOLUTION_OPTIONS[0]
    );
    focusBuilderAndScroll(`Consulta preparada para: ${meta.shortLabel}.`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <main
        id="main-content"
        tabIndex={-1}
        className="font-editorial-body focus:outline-hidden bg-white text-slate-900"
      >
        {/* 1. CABECERA EDITORIAL */}
        <PageHeroLight
          editorial={true}
          compactMobile={true}
          breadcrumbs={[
            { label: 'Inicio', href: '/' },
            { label: 'Tintorería profesional', href: '/tintoreria-vigo' },
            { label: 'Novia, fiesta, comunión y bautizo' },
          ]}
          onNavigate={onNavigate}
          kicker="Desde 2011 · Sin envíos fuera de Vigo · Valoración previa sin compromiso"
          title={SERVICIO_NOVIA_CEREMONIA_DATA.h1}
          description={SERVICIO_NOVIA_CEREMONIA_DATA.subtituloCabecera}
          mobileDescription="Puesta a punto al vapor antes de la celebración o recuperación de bajos, encajes y faldones tras el evento en nuestras instalaciones en Vigo."
          note={SERVICIO_NOVIA_CEREMONIA_DATA.aclaracionServicio}
          mobileNoteLabel="Nota sobre valoración y resguardo"
          mobileNoteHideLabel="Ocultar aclaración del servicio"
          whatsappHref={whatsappUrl}
          whatsappLabel="Preparar consulta con 3 fotos"
          onWhatsAppClick={() =>
            trackWhatsAppClick(
              SERVICIO_NOVIA_CEREMONIA_DATA.url,
              'service_detail',
              { service_id: 'novia-ceremonia' }
            )
          }
          secondaryAction={{
            label: 'Tiendas en Vigo y comarca',
            href: '#puntos-entrega-ceremonia',
            icon: <Store className="w-4 h-4 shrink-0" aria-hidden="true" />,
            isInternalRoute: false,
          }}
          image={{
            src: heroNoviaImg,
            alt: 'Vestido de novia con encaje preparado para inspección y vaporizado artesanal en Tintorería Mimos Vigo',
            caption:
              '3 tiendas propias en Vigo con talleres propios de costura in situ: revisión previa compartida y resguardo detallado antes de intervenir.',
            fallbackTitle: 'Limpieza y cuidado de vestidos de novia y ceremonia',
            fallbackSubtitle:
              'Tratamiento individualizado en nuestras instalaciones en Vigo',
          }}
        />

        {/* 2. MOMENTO DE USO + VITRINA POR CATEGORÍA */}
        <section
          id="planchado-antes-evento"
          aria-labelledby="momento-ceremonia-heading"
          className="scroll-mt-20 py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14 sm:space-y-16">
            {/* Sub-bloque A: Selector de momento (Antes vs Después) */}
            <div className="rounded-2xl bg-[#FAF9F6] p-6 sm:p-8 lg:p-10 border border-slate-200/80">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
                <div className="max-w-2xl space-y-2">
                  <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                    Según el momento en el que estés
                  </p>
                  <h2
                    id="momento-ceremonia-heading"
                    className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                  >
                    ¿Preparas una celebración o quieres limpiar una prenda tras el evento?
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="Momento del evento"
                  className="inline-flex rounded-full bg-white p-1 border border-slate-200/80 self-start shrink-0"
                >
                  {SERVICIO_NOVIA_CEREMONIA_DATA.momentosUso.map(
                    (momento, idx) => {
                      const selected = activeMomentIdx === idx;
                      return (
                        <button
                          key={momento.id}
                          ref={(el) => {
                            momentTabRefs.current[idx] = el;
                          }}
                          id={`moment-tab-${momento.id}`}
                          role="tab"
                          aria-selected={selected}
                          aria-controls="bridal-moment-panel"
                          tabIndex={selected ? 0 : -1}
                          type="button"
                          onClick={() => setActiveMomentIdx(idx)}
                          onKeyDown={(e) => handleMomentTabKeyDown(e, idx)}
                          className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            selected
                              ? 'bg-[#002147] text-white'
                              : 'text-slate-600 hover:text-[#002147]'
                          }`}
                        >
                          {idx === 0 ? 'Antes del evento' : 'Después del evento'}
                        </button>
                      );
                    }
                  )}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  id="bridal-moment-panel"
                  role="tabpanel"
                  aria-labelledby={`moment-tab-${activeMoment.id}`}
                  key={activeMoment.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
                >
                  <div className="lg:col-span-8 space-y-4">
                    <div>
                      <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                        {activeMoment.titulo}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#0C65A1] font-medium mt-1">
                        {activeMoment.subtitulo}
                      </p>
                    </div>

                    <ul className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                      {activeMoment.casos.map((caso) => (
                        <li
                          key={caso}
                          className="py-3.5 flex items-start gap-3 text-xs sm:text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{caso}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lg:col-span-4 rounded-2xl bg-[#F4F9FE] p-6 space-y-4 flex flex-col justify-between">
                    <div className="space-y-2">
                      <p className="text-xs font-semibold text-[#0C65A1]">
                        Cómo actuamos en este caso
                      </p>
                      <p className="text-sm text-slate-700 leading-[1.65]">
                        {activeMoment.enfoque}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => selectMomentAndScroll(activeMomentIdx)}
                      className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-full transition-colors cursor-pointer sm:whitespace-nowrap shrink-0"
                    >
                      <span>
                        {activeMomentIdx === 0
                          ? 'Consultar puesta a punto'
                          : 'Consultar limpieza y bajos'}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Sub-bloque B: Vitrina interactiva por categoría */}
            <div>
              <div className="max-w-3xl mb-8 sm:mb-10 space-y-2">
                <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                  Cada tejido exige un criterio propio
                </p>
                <h2 className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance">
                  Especialistas en novia, madrina, comunión, bautizo y chaqué
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                  Selecciona una categoría para ver los tejidos que tratamos y cómo cuidamos cada pieza sin mezclar procesos.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Izquierda (5 cols): Selector */}
                <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                  {SERVICIO_NOVIA_CEREMONIA_DATA.prendasTratadas.map((item) => {
                    const meta =
                      CATEGORY_VISUAL_META[item.id] ??
                      CATEGORY_VISUAL_META.novia;
                    const Icon = meta.icon;
                    const isSelected = activeCategory.id === item.id;
                    return (
                      <button
                        key={item.id}
                        id={`bridal-tab-${item.id}`}
                        type="button"
                        aria-pressed={isSelected}
                        aria-controls="bridal-specialty-panel"
                        onClick={() => setActiveCategoryId(item.id)}
                        className={`w-full min-h-[68px] text-left p-4 rounded-2xl border transition-colors cursor-pointer flex items-center gap-3.5 ${
                          isSelected
                            ? 'border-[#0C65A1] bg-[#F4F9FE]'
                            : 'bg-white border-slate-200/80 hover:border-[#0C65A1]/60'
                        }`}
                      >
                        <span
                          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-[#0C65A1] text-white'
                              : 'bg-[#FAF9F6] text-[#0C65A1]'
                          }`}
                        >
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm sm:text-base font-semibold text-[#002147] leading-tight">
                            {meta.shortLabel}
                          </p>
                          <p className="text-xs mt-0.5 truncate text-slate-600">
                            {item.tejidos}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Derecha (7 cols): Vitrina viva */}
                <div
                  id="bridal-specialty-panel"
                  role="region"
                  aria-labelledby={`bridal-tab-${activeCategory.id}`}
                  className="lg:col-span-7"
                >
                  <AnimatePresence mode="wait">
                    <motion.article
                      key={activeCategory.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                      className="rounded-2xl bg-[#FAF9F6] border border-slate-200/80 overflow-hidden"
                    >
                      <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#F4F9FE]">
                        {!showcaseImgError[activeCategory.id] ? (
                          <img
                            src={activeCategoryMeta.image}
                            alt={activeCategoryMeta.alt}
                            width={1200}
                            height={896}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setShowcaseImgError((prev) => ({
                                ...prev,
                                [activeCategory.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-[#002147] font-semibold p-6 text-center bg-[#F4F9FE]">
                            {activeCategory.titulo}
                          </div>
                        )}
                      </div>

                      <div className="p-6 sm:p-8 space-y-5">
                        <div className="space-y-2">
                          <p className="text-xs font-mono font-medium text-[#0C65A1]">
                            {activeCategory.tejidos}
                          </p>
                          <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                            {activeCategory.titulo}
                          </h3>
                          <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                            {activeCategory.descripcion}
                          </p>
                        </div>

                        <div className="pt-4 border-t border-slate-200/80 flex items-start gap-3">
                          <CheckCircle2
                            className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <p className="text-xs sm:text-sm text-slate-700 font-medium leading-relaxed">
                            {activeCategory.atencionEspecial}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                          <button
                            type="button"
                            onClick={() =>
                              selectCategoryAndConsult(activeCategory.id)
                            }
                            className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          >
                            <MessageCircle
                              className="w-4 h-4 shrink-0"
                              aria-hidden="true"
                            />
                            <span>Consultar esta prenda</span>
                          </button>

                          <a
                            href="/arreglos-de-ropa-vigo"
                            onClick={(e) =>
                              onNavigate('/arreglos-de-ropa-vigo', e)
                            }
                            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline sm:whitespace-nowrap shrink-0 transition-colors"
                          >
                            <span>¿Necesita también arreglo de costura?</span>
                            <ArrowUpRight
                              className="w-4 h-4 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PROTOCOLO ARTESANAL EN 5 FASES + TALLER PROPIO DE COSTURA */}
        <section
          aria-labelledby="protocolo-ceremonia-heading"
          className="py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Columna izquierda */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                    Cómo trabajamos una pieza irrepetible
                  </p>
                  <h2
                    id="protocolo-ceremonia-heading"
                    className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                  >
                    Protocolo en 5 pasos y taller propio de costura en Vigo
                  </h2>
                </div>

                <figure className="rounded-2xl overflow-hidden border border-slate-200/80 bg-white">
                  <div className="relative aspect-[4/3] w-full bg-[#F4F9FE]">
                    {!detailImgError ? (
                      <img
                        src={tejidosCeremoniaImg}
                        alt="Detalle de encaje bordado, tul y perlas sobre tejido de ceremonia revisado antes del tratamiento"
                        width={1200}
                        height={896}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setDetailImgError(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center p-6 text-center text-sm text-[#002147] font-semibold bg-[#F4F9FE]">
                        Protección de encajes, tul y pedrería en taller
                      </div>
                    )}
                  </div>
                  <figcaption className="p-5 sm:p-6 space-y-1.5 border-t border-slate-200/80">
                    <h3 className="text-sm sm:text-base font-semibold text-[#002147]">
                      Limpieza en seco suave o Wet Cleaning según fibra
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      En seco para grasas, maquillaje y asfalto manteniendo sedas y entretelas; Wet Cleaning controlado para sudor, sales y azúcares respetando linos y algodones.
                    </p>
                  </figcaption>
                </figure>

                {/* Bloque de Costura Propia sin borde lateral grueso */}
                <article className="rounded-2xl border border-[#0C65A1]/25 bg-[#F4F9FE] p-6 space-y-4">
                  <div className="flex items-center gap-3">
                    <img
                      src="/images/ositos/osito-costura.webp"
                      alt=""
                      aria-hidden="true"
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-12 h-12 object-contain mix-blend-multiply shrink-0"
                    />
                    <div className="flex items-start gap-2 text-[#0C65A1]">
                      <Scissors
                        className="w-4 h-4 shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <p className="text-xs sm:text-sm font-semibold text-[#002147] leading-snug">
                        Modistería propia en {SEWING_WORKSHOP_ADDRESSES}
                      </p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Recepción también en Navia. Si el vestido requiere ajustar largo, asegurar un enganche en el tul o reponer una presilla de cola, no sale de nuestras manos:
                  </p>
                  <div className="divide-y divide-slate-200/80 border-t border-slate-200/80 pt-3 space-y-3">
                    {SERVICIO_NOVIA_CEREMONIA_DATA.flujosCostura.map(
                      (flujo, idx) => (
                        <div
                          key={flujo.titulo}
                          className="pt-3 first:pt-0 space-y-0.5"
                        >
                          <p className="text-xs font-semibold text-[#002147]">
                            <span className="font-mono text-[#0C65A1]">
                              0{idx + 1}
                            </span>{' '}
                            · {flujo.titulo}
                          </p>
                          <p className="text-xs text-slate-600 leading-relaxed">
                            {flujo.detalle}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                  <a
                    href="/arreglos-de-ropa-vigo"
                    onClick={(e) => onNavigate('/arreglos-de-ropa-vigo', e)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline"
                  >
                    <span>Ver catálogo de costura y arreglos</span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </article>
              </div>

              {/* Columna derecha: Lista editorial */}
              <div className="lg:col-span-7 rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-8">
                <ol className="divide-y divide-slate-200/80">
                  {SERVICIO_NOVIA_CEREMONIA_DATA.fasesProtocolo.map((fase) => (
                    <li
                      key={fase.num}
                      className="py-5 first:pt-0 last:pb-0 flex items-start gap-4 sm:gap-5"
                    >
                      <span className="font-mono tabular-nums text-lg sm:text-xl font-medium text-[#0C65A1] shrink-0 leading-none pt-1">
                        {fase.num}
                      </span>
                      <div className="space-y-1.5">
                        <h3 className="font-editorial-display text-lg font-medium text-[#002147]">
                          {fase.titulo}
                        </h3>
                        <p className="text-sm text-slate-600 leading-[1.65]">
                          {fase.descripcion}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CONSULTA POR WHATSAPP CON 3 FOTOS + CRITERIOS DE PRESUPUESTO */}
        <section
          id="consulta-vestido"
          aria-labelledby="consultor-ceremonia-heading"
          className="scroll-mt-20 py-12 sm:py-16 lg:py-22 bg-[#F4F9FE] border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 space-y-2.5">
              <div className="flex items-center gap-3">
                <img
                  src="/images/ositos/osito-tintoreria.webp"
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
                  Orientación previa con Mimo · WhatsApp {CONTACT_INFO.whatsappNumber}
                </p>
              </div>
              <h2
                id="consultor-ceremonia-heading"
                className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Envíanos 3 fotos por WhatsApp y te orientamos antes de traer tu prenda
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                Prepara tu mensaje en 20 segundos sin desplazarte cargando con el vestido. Las fotos nos permiten darte orientación realista y acordar el presupuesto exacto al ver el tejido en tienda.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Formulario guiado */}
              <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-5">
                <p role="status" aria-live="polite" className="sr-only">
                  {consultNotice}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="bridal-garment-type"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      1. Tipo de prenda
                    </label>
                    <select
                      ref={garmentSelectRef}
                      id="bridal-garment-type"
                      value={tipoPrenda}
                      onChange={(e) => setTipoPrenda(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-base lg:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                    >
                      {GARMENT_TYPES.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bridal-moment"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      2. Momento y necesidad
                    </label>
                    <select
                      id="bridal-moment"
                      value={momentoNecesidad}
                      onChange={(e) => setMomentoNecesidad(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-base lg:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                    >
                      {MOMENT_OPTIONS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bridal-fabric"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      3. Características del tejido
                    </label>
                    <select
                      id="bridal-fabric"
                      value={tejidoDetalle}
                      onChange={(e) => setTejidoDetalle(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-base lg:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                    >
                      {FABRIC_DETAILS.map((f) => (
                        <option key={f} value={f}>
                          {f}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="bridal-solution"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      4. Qué quieres solucionar
                    </label>
                    <select
                      id="bridal-solution"
                      value={solucionPrincipal}
                      onChange={(e) => setSolucionPrincipal(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-base lg:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                    >
                      {SOLUTION_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="bridal-delivery"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    5. Punto de entrega preferido en Vigo y comarca
                  </label>
                  <select
                    id="bridal-delivery"
                    value={puntoEntrega}
                    onChange={(e) => setPuntoEntrega(e.target.value)}
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-base lg:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                  >
                    {DELIVERY_POINTS.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="bridal-notes"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    Detalles opcionales (fecha del evento, manchas concretas, cola, velo...)
                  </label>
                  <textarea
                    id="bridal-notes"
                    rows={2}
                    value={observaciones}
                    onChange={(e) => setObservaciones(e.target.value)}
                    placeholder="Ej.: Comunión dentro de 3 semanas y faldón de lino heredado con ligero tono amarillo en el pecho..."
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-base lg:text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                  />
                </div>

                <div className="pt-3 border-t border-slate-200/80 flex items-start gap-3">
                  <Camera
                    className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <strong className="font-semibold text-[#002147]">
                      3 fotos útiles al abrir el chat:
                    </strong>{' '}
                    (1) vista completa de frente, (2) etiqueta interior o zona con pedrería y (3) detalle con buena luz del bajo o mancha principal.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackFormPrepared(
                        SERVICIO_NOVIA_CEREMONIA_DATA.url,
                        'quote_ceremonia'
                      );
                      trackWhatsAppClick(
                        SERVICIO_NOVIA_CEREMONIA_DATA.url,
                        'service_detail_builder',
                        { service_id: 'novia-ceremonia-builder' }
                      );
                    }}
                    className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm sm:text-base py-3 px-6 rounded-full transition-colors sm:whitespace-nowrap"
                  >
                    <MessageCircle
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span>Abrir WhatsApp con esta consulta</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-[48px] inline-flex items-center justify-center gap-1.5 border border-slate-300 bg-white hover:border-[#002147] px-5 py-3 rounded-full text-xs sm:text-sm font-medium text-[#002147] cursor-pointer transition-colors whitespace-nowrap shrink-0"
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
                      Texto de consulta copiado al portapapeles.
                    </span>
                  )}
                  {copyStatus === 'error' && (
                    <p className="text-xs text-[#9E440E] font-medium">
                      No se pudo copiar automáticamente en este navegador; pulsa «Abrir WhatsApp con esta consulta» para enviar el mensaje directamente.
                    </p>
                  )}
                </div>

                <p className="text-xs text-slate-600 leading-relaxed pt-3 border-t border-slate-200/80">
                  <strong className="font-semibold text-[#002147]">
                    Privacidad en la consulta:
                  </strong>{' '}
                  Responsable: {CONTACT_INFO.legalName} (NIF {CONTACT_INFO.cif}). Finalidad: orientarte sobre el cuidado de tu prenda mediante tus fotografías.{' '}
                  <a
                    href="/privacidad"
                    onClick={(e) => onNavigate('/privacidad', e)}
                    className="underline font-medium text-[#0C65A1] hover:text-[#002147]"
                  >
                    Política de privacidad
                  </a>
                  .
                </p>
              </div>

              {/* Barra lateral: Transparencia de presupuesto */}
              <aside className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#0C65A1]">
                    Sin tarifas estándar ni precios sorpresa
                  </p>
                  <h3 className="font-editorial-display text-xl font-medium text-[#002147] tracking-[-0.015em]">
                    Cómo valoramos tu encargo con total franqueza
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Nunca iniciamos un tratamiento sin aceptar antes el presupuesto acordado. Evaluamos juntos estos 4 criterios:
                  </p>
                </div>

                <dl className="divide-y divide-slate-200/80">
                  {SERVICIO_NOVIA_CEREMONIA_DATA.criteriosPresupuesto.map(
                    (criterio, idx) => (
                      <div
                        key={criterio.titulo}
                        className="py-3.5 first:pt-0 last:pb-0"
                      >
                        <dt className="text-sm font-semibold text-[#002147] flex items-center gap-2">
                          <span className="font-mono text-xs text-[#0C65A1]">
                            0{idx + 1}
                          </span>
                          <span>{criterio.titulo}</span>
                        </dt>
                        <dd className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {criterio.detalle}
                        </dd>
                      </div>
                    )
                  )}
                </dl>

                <p className="text-xs text-slate-600 leading-relaxed pt-3 border-t border-slate-200/80">
                  Plazos realistas desde el primer día: te damos fecha segura tras ver la prenda para no arriesgar tejidos delicados con secados forzados.
                </p>
              </aside>
            </div>
          </div>
        </section>

        {/* 5. CLIMA DE VIGO (77 % HUMEDAD): QUÉ EVITAR VS CÓMO GUARDARLO */}
        <section
          aria-labelledby="conservacion-humedad-heading"
          className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-end">
              <div className="lg:col-span-7 space-y-2.5">
                <div className="flex items-center gap-2 text-[#0C65A1]">
                  <Droplets className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <p className="text-xs sm:text-sm font-semibold">
                    Humedad atlántica de Vigo (77 % media anual)
                  </p>
                </div>
                <h2
                  id="conservacion-humedad-heading"
                  className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                >
                  Cómo evitar que un vestido blanco o un faldón antiguo amarillee en el armario
                </h2>
              </div>
              <p className="lg:col-span-5 text-sm text-slate-600 leading-[1.65]">
                En Vigo superamos el 80 % de humedad en otoño e invierno. Los restos invisibles de champán o sudor y la bolsa de plástico hermética son las principales causas de manchas ocres meses después de la boda.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {SERVICIO_NOVIA_CEREMONIA_DATA.factoresClimaVigo.map((item) => (
                <article
                  key={item.dato}
                  className="rounded-2xl bg-[#FAF9F6] border border-slate-200/80 p-6 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <h3 className="font-editorial-display text-lg font-medium text-[#002147]">
                      {item.dato}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {item.impacto}
                    </p>
                  </div>
                  <p className="pt-3 border-t border-slate-200/80 text-xs sm:text-sm font-medium text-[#0C65A1] leading-relaxed">
                    {item.recomendacion}
                  </p>
                </article>
              ))}
            </div>

            {/* Comparativa Qué evitar vs Cómo lo entregamos */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <article className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 sm:p-8 space-y-5">
                <div className="flex items-start gap-3">
                  <ShieldAlert
                    className="w-5 h-5 text-[#9E440E] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                      Qué evitar en casa antes de traerlo
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                      Casi todos los cercos definitivos se producen por remedios caseros o plástico cerrado.
                    </p>
                  </div>
                </div>

                <ul className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                  {SERVICIO_NOVIA_CEREMONIA_DATA.erroresEvitar.map((err) => (
                    <li key={err.titulo} className="py-4 space-y-1">
                      <div className="flex items-start gap-2.5">
                        <XCircle
                          className="w-4 h-4 text-[#9E440E] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p className="text-xs sm:text-sm font-semibold text-[#002147] leading-snug">
                          {err.titulo}
                        </p>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
                        {err.motivo}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="lg:col-span-5 rounded-2xl bg-[#F4F9FE] border border-[#0C65A1]/25 p-6 sm:p-8 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <div className="flex items-start gap-2.5 text-[#0C65A1]">
                    <Sparkles
                      className="w-5 h-5 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                      Entrega en percha ancha con funda transpirable
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    Te entregamos la prenda planchada al vapor, colgada desde sus cintas interiores y protegida del polvo sin retener humedad.
                  </p>
                  <ul className="space-y-2.5 pt-3 border-t border-slate-200/80">
                    {SERVICIO_NOVIA_CEREMONIA_DATA.consejosConservacion.map(
                      (tip) => (
                        <li
                          key={tip}
                          className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{tip}</span>
                        </li>
                      )
                    )}
                  </ul>
                  <p className="pt-2 text-xs text-slate-700 leading-relaxed">
                    ¿Mancha reciente de vino tinto en un vestido de invitada o seda?{' '}
                    <a
                      href="/blog/como-quitar-mancha-vino-tinto-ropa-delicada"
                      onClick={(e) =>
                        onNavigate(
                          '/blog/como-quitar-mancha-vino-tinto-ropa-delicada',
                          e
                        )
                      }
                      className="font-semibold text-[#0C65A1] underline underline-offset-2 hover:text-[#002147]"
                    >
                      Lee nuestro protocolo de primeros minutos →
                    </a>
                  </p>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick(
                      SERVICIO_NOVIA_CEREMONIA_DATA.url,
                      'service_detail_secondary',
                      { service_id: 'novia-ceremonia' }
                    )
                  }
                  className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm py-3 px-5 rounded-full transition-colors sm:whitespace-nowrap"
                >
                  <MessageCircle
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Consultar conservación o limpieza</span>
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* 6. RESEÑAS REALES + RED FÍSICA DE TIENDAS Y PUNTOS */}
        <section
          id="puntos-entrega-ceremonia"
          aria-labelledby="resenas-ceremonia-heading"
          className="scroll-mt-20 py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Reseñas reales en Google */}
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-[#0C65A1] mb-1">
                    Opiniones reales de clientes en Google
                  </p>
                  <h2
                    id="resenas-ceremonia-heading"
                    className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                  >
                    Lo que dicen quienes ya confían sus prendas especiales a Mimos
                  </h2>
                </div>
                <a
                  href={CONTACT_INFO.googleReviewsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#002147] hover:text-[#0C65A1] hover:underline whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Ver todas las reseñas en Google</span>
                  <ExternalLink
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {RESENAS_REALES.map((resena) => (
                  <blockquote
                    key={resena.autor}
                    className="rounded-2xl bg-white border border-slate-200/80 p-6 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <span
                          className="text-[#9E440E] font-semibold"
                          aria-label="Valoración de 5 estrellas"
                        >
                          ★★★★★
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{resena.origen}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                        «{resena.texto}»
                      </p>
                    </div>
                    <footer className="text-xs sm:text-sm font-semibold text-[#002147] pt-3 border-t border-slate-200/80">
                      {resena.autor}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </div>

            {/* Tiendas propias + puntos colaboradores + domicilio */}
            <div className="pt-10 border-t border-slate-200/80">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em]">
                    3 tiendas propias en Vigo, {PUNTOS_COLABORADORES.length} puntos colaboradores y recogida a domicilio
                  </h2>
                  <p className="text-sm text-slate-600 mt-1.5">
                    Atención directa en mostrador, recepción en tu comarca o recogida concertada en casa.
                  </p>
                </div>
                <a
                  href="/puntos-mimos"
                  onClick={(e) => onNavigate('/puntos-mimos', e)}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline sm:whitespace-nowrap shrink-0 transition-colors"
                >
                  <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Ver mapa y horarios completos</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-5">
                {TIENDAS_PROPIAS.map((t) => {
                  const storeHref = STORE_ROUTE_BY_ID[t.id] || '/puntos-mimos';
                  return (
                    <article
                      key={t.id}
                      className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-2 flex flex-col justify-between"
                    >
                      <div className="space-y-1.5">
                        <p className="text-xs font-semibold text-[#0C65A1]">
                          Tienda propia Mimos · {t.localidad}
                        </p>
                        <h3 className="font-editorial-display text-lg font-medium text-[#002147]">
                          {t.nombre_mostrado}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-600">
                          {t.direccion} · {t.codigo_postal} {t.localidad}
                        </p>
                        <p className="text-xs text-slate-600">
                          {t.horario.resumen}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <a
                          href={`tel:+34${t.telefono}`}
                          onClick={() =>
                            trackPhoneClick(
                              SERVICIO_NOVIA_CEREMONIA_DATA.url,
                              'store_card',
                              { store_id: t.id }
                            )
                          }
                          className="inline-flex items-center min-h-[44px] sm:min-h-0 font-semibold tabular-nums text-[#0C65A1] hover:text-[#002147] hover:underline"
                        >
                          Tel. {t.telefonos_mostrados}
                        </a>
                        <a
                          href={storeHref}
                          onClick={(e) => onNavigate(storeHref, e)}
                          className="inline-flex items-center min-h-[44px] sm:min-h-0 font-medium text-[#002147] hover:text-[#0C65A1] hover:underline"
                        >
                          Ver ficha de tienda →
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Truck
                    className="w-5 h-5 text-[#0C65A1] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <strong className="font-semibold text-[#002147]">
                      Puntos colaboradores y domicilio:
                    </strong>{' '}
                    recepción en{' '}
                    {PUNTOS_COLABORADORES.map(
                      (p) => `${p.localidad} (${p.nombre_comercio})`
                    ).join(', ')}{' '}
                    y recogida a domicilio bajo consulta (sujeta a importe mínimo).
                  </p>
                </div>
                <a
                  href="/recogida-a-domicilio"
                  onClick={(e) => onNavigate('/recogida-a-domicilio', e)}
                  className="inline-flex items-center min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline sm:whitespace-nowrap shrink-0 transition-colors"
                >
                  Ver recogida a domicilio →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 7. PREGUNTAS FRECUENTES (Columna única editorial) */}
        <section
          aria-labelledby="faq-ceremonia-heading"
          className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 sm:mb-10 space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Dudas habituales antes de dejar tu prenda
              </p>
              <h2
                id="faq-ceremonia-heading"
                className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Preguntas frecuentes sobre limpieza de vestidos de novia, fiesta, comunión y bautizo en Vigo
              </h2>
            </div>

            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {SERVICIO_NOVIA_CEREMONIA_DATA.preguntasFrecuentes.map((faq) => (
                <details key={faq.pregunta} className="group py-4 sm:py-5">
                  <summary className="min-h-[44px] font-semibold text-[#002147] cursor-pointer list-none flex items-center justify-between gap-4 text-[15px] sm:text-base">
                    <span>{faq.pregunta}</span>
                    <span
                      className="text-[#0C65A1] text-xl font-light group-open:rotate-45 transition-transform shrink-0"
                      aria-hidden="true"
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
        </section>

        {/* 8. ENLACES RELACIONADOS Y LLAMADA FINAL */}
        <section className="py-12 sm:py-16 bg-[#FAF9F6]">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-6 space-y-1">
              <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                Servicios relacionados en Tintorería Mimos Vigo
              </h2>
              <p className="text-sm text-slate-600">
                Combina el cuidado de tus vestidos de ceremonia con costura in situ, planchado y recogida a domicilio:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              {SERVICIO_NOVIA_CEREMONIA_DATA.enlacesRelacionados.map((rel) => (
                <a
                  key={rel.href}
                  href={rel.href}
                  onClick={(e) => onNavigate(rel.href, e)}
                  className="p-6 rounded-2xl border border-slate-200/80 hover:border-[#0C65A1] bg-white flex flex-col justify-between group transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-base font-semibold text-[#002147] group-hover:text-[#0C65A1] transition-colors">
                        {rel.titulo}
                      </h3>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#0C65A1] shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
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
                    trackWhatsAppClick(
                      SERVICIO_NOVIA_CEREMONIA_DATA.url,
                      'service_detail_footer',
                      { service_id: 'novia-ceremonia' }
                    )
                  }
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors sm:whitespace-nowrap"
                >
                  <MessageCircle
                    className="w-4 h-4 shrink-0"
                    aria-hidden="true"
                  />
                  <span>Consultar prenda con Mimo</span>
                </a>
                <a
                  href={CONTACT_INFO.phoneHref}
                  onClick={() =>
                    trackPhoneClick(
                      SERVICIO_NOVIA_CEREMONIA_DATA.url,
                      'service_detail'
                    )
                  }
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-sm px-5 py-3 rounded-full transition-colors sm:whitespace-nowrap"
                >
                  <Phone
                    className="w-4 h-4 text-[#0C65A1] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="tabular-nums">
                    {CONTACT_INFO.phoneDisplay}
                  </span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
};
