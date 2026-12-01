import React, { useRef, useState } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import {
  ArrowLeft,
  ArrowUpRight,
  BedDouble,
  Blinds,
  Check,
  CheckCircle2,
  Copy,
  Droplets,
  ExternalLink,
  Home,
  Layers,
  MessageCircle,
  Phone,
  Scissors,
  ShieldAlert,
  Sparkles,
  Store,
  Truck,
  XCircle,
} from 'lucide-react';
import edredonPlumasImg from '../assets/images/edredon_plumas_taller_1794731040431.webp';
import cortinasEstoresImg from '../assets/images/cortinas_estores_taller_1794731040136.webp';
import { SERVICIO_TEXTILES_HOGAR_DATA } from '../data/servicePagesData';
import {
  TIENDAS_PROPIAS,
  PUNTOS_COLABORADORES,
  RESENAS_REALES,
  CONTACT_INFO,
  IMAGES,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import { trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';
import { PageHeroLight } from './PageHeroLight';

interface HomeTextilesPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const PIECE_TYPES = [
  'Edredón nórdico de plumas / plumón',
  'Edredón nórdico sintético / colcha boutí',
  'Cortinas / visillos (entrego yo en tienda)',
  'Cortinas / cortinajes (quiero consultar desmontaje y colocación en casa)',
  'Estores textiles de tela (paqueto o varillas)',
  'Mantas gruesas / fundas desenfundables de sofá o colchón',
];

const SIZE_OR_QTY_OPTIONS = [
  'Cama individual (90 / 105 cm) o 1 pieza pequeña',
  'Cama matrimonio (135 / 150 cm) o 2 piezas',
  'Cama grande / King Size (180 / 200 cm)',
  'Cortinas: 1–2 ventanas (2–4 paños)',
  'Cortinaje completo de salón o varias estancias',
  'Varios edredones / mantas en el mismo encargo',
];

const MATERIAL_OPTIONS = [
  'Pluma o plumón natural',
  'Fibra hueca / poliéster sintético',
  'Lino, algodón o tejido natural delicado',
  'Terciopelo, gasa o cortina con forro grueso',
  'Lana, coralina o pelo largo',
  'No estoy seguro / Prefiero enviar foto de etiqueta',
];

const EXTRA_SERVICE_OPTIONS = [
  'Solo lavado, higienización y secado / planchado',
  'Retirada de cortinas en casa + limpieza + volver a colocar',
  'Limpieza + repaso de costura (bajo, cinta, ollaos o cremallera)',
  'Manchas concretas o mal olor tras lavar en casa',
];

const DELIVERY_POINTS = [
  'Navia — Sede Central (C/ Teixugueiras, 11, bajo 9)',
  'Vigo Centro — Rúa de Venezuela, 29, Entreplanta (taller de costura in situ)',
  'Vigo — Alcalde Gregorio Espino, 42 (taller de costura in situ)',
  "Vigo As Travesas — Punto colaborador D'Passo",
  'Redondela — Punto colaborador (C/ José Regojo, 29)',
  'Gondomar — Punto colaborador (Puntadas No Aire)',
  'Ponteareas — Punto colaborador (Arregla2)',
  'O Porriño — Punto colaborador (Telas y Más)',
  'Consultar recogida o retirada de cortinas a domicilio con Mimo',
];

const STORE_ROUTE_BY_ID: Record<string, string> = {
  'as-teixugueiras': '/tienda-mimos-navia-vigo',
  'gregorio-espino': '/tienda-mimos-gregorio-espino-vigo',
  'rua-venezuela': '/tienda-mimos-venezuela-vigo',
};

interface SpecialtyVisualMeta {
  image: string;
  alt: string;
  pieceOption: string;
  materialOption: string;
  extraOption: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SPECIALTY_VISUAL_META: Record<string, SpecialtyVisualMeta> = {
  edredones: {
    image: edredonPlumasImg,
    alt: 'Edredón nórdico de plumas recién lavado, seco y esponjoso frente a secadora de gran capacidad en taller',
    pieceOption: PIECE_TYPES[0],
    materialOption: MATERIAL_OPTIONS[0],
    extraOption: EXTRA_SERVICE_OPTIONS[0],
    icon: BedDouble,
  },
  cortinas: {
    image: cortinasEstoresImg,
    alt: 'Cortinas de lino natural recién vaporizadas junto a estor textil de varillas en taller propio',
    pieceOption: PIECE_TYPES[3],
    materialOption: MATERIAL_OPTIONS[2],
    extraOption: EXTRA_SERVICE_OPTIONS[1],
    icon: Home,
  },
  'estores-textiles': {
    image: cortinasEstoresImg,
    alt: 'Estor textil de tela con varillas preparado y planchado al vapor en bastidor de taller',
    pieceOption: PIECE_TYPES[4],
    materialOption: MATERIAL_OPTIONS[2],
    extraOption: EXTRA_SERVICE_OPTIONS[0],
    icon: Blinds,
  },
  'mantas-fundas': {
    image: IMAGES.blogEdredon,
    alt: 'Mantas, colchas y fundas desenfundables limpias y dobladas en lavandería profesional',
    pieceOption: PIECE_TYPES[5],
    materialOption: MATERIAL_OPTIONS[4],
    extraOption: EXTRA_SERVICE_OPTIONS[0],
    icon: Layers,
  },
};

export const HomeTextilesPage: React.FC<HomeTextilesPageProps> = ({
  onNavigate,
}) => {
  const [activeSpecId, setActiveSpecId] = useState<string>(
    SERVICIO_TEXTILES_HOGAR_DATA.especialidades[0].id
  );

  const [tipoPieza, setTipoPieza] = useState(PIECE_TYPES[0]);
  const [medidaCantidad, setMedidaCantidad] = useState(SIZE_OR_QTY_OPTIONS[1]);
  const [materialDetalle, setMaterialDetalle] = useState(MATERIAL_OPTIONS[0]);
  const [servicioExtra, setServicioExtra] = useState(EXTRA_SERVICE_OPTIONS[0]);
  const [puntoEntrega, setPuntoEntrega] = useState(DELIVERY_POINTS[0]);
  const [observaciones, setObservaciones] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>('idle');
  const [consultNotice, setConsultNotice] = useState('');
  const pieceSelectRef = useRef<HTMLSelectElement | null>(null);

  const [showcaseImgError, setShowcaseImgError] = useState<Record<string, boolean>>({});

  const activeSpec =
    SERVICIO_TEXTILES_HOGAR_DATA.especialidades.find(
      (item) => item.id === activeSpecId
    ) ?? SERVICIO_TEXTILES_HOGAR_DATA.especialidades[0];

  const activeMeta =
    SPECIALTY_VISUAL_META[activeSpec.id] ?? SPECIALTY_VISUAL_META.edredones;

  const orderedReviews = [...RESENAS_REALES].sort((a, b) => {
    const aHasCurtains = a.texto.toLowerCase().includes('cortinajes') ? -1 : 0;
    const bHasCurtains = b.texto.toLowerCase().includes('cortinajes') ? -1 : 0;
    return aHasCurtains - bHasCurtains;
  });

  const buildHomeTextilesWhatsAppMessage = () => {
    const lines = [
      'Hola, Mimo. Quiero consultar el cuidado de textiles del hogar.',
      `Pieza: ${tipoPieza}`,
      `Medida o cantidad: ${medidaCantidad}`,
      `Material / relleno: ${materialDetalle}`,
      `Modalidad: ${servicioExtra}`,
      `Punto o zona: ${puntoEntrega}`,
    ];
    if (observaciones.trim()) {
      lines.push(`Notas adicionales: ${observaciones.trim()}`);
    }
    lines.push(
      'Si ayuda, te paso ahora foto de la etiqueta o de las ventanas/piezas para que me orientéis.'
    );
    return lines.join('\n');
  };

  const whatsappUrl = buildMimoWhatsAppUrl(buildHomeTextilesWhatsAppMessage());

  const handleCopy = async () => {
    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(buildHomeTextilesWhatsAppMessage());
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 3000);
    } catch {
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 4500);
    }
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const selectSpecialtyAndConsult = (specId: string) => {
    const meta = SPECIALTY_VISUAL_META[specId] ?? SPECIALTY_VISUAL_META.edredones;
    const matchedSpec = SERVICIO_TEXTILES_HOGAR_DATA.especialidades.find(
      (item) => item.id === specId
    );
    setTipoPieza(meta.pieceOption);
    setMaterialDetalle(meta.materialOption);
    setServicioExtra(meta.extraOption);
    if (specId === 'cortinas') {
      setMedidaCantidad(SIZE_OR_QTY_OPTIONS[3]);
      setPuntoEntrega(DELIVERY_POINTS[8]);
    } else if (specId === 'estores-textiles') {
      setMedidaCantidad(SIZE_OR_QTY_OPTIONS[3]);
    } else {
      setMedidaCantidad(SIZE_OR_QTY_OPTIONS[1]);
    }
    setConsultNotice(
      matchedSpec
        ? `Consulta preparada para: ${matchedSpec.tituloCorto}.`
        : 'Consulta preparada.'
    );
    scrollToElement('consulta-textiles-hogar');
    pieceSelectRef.current?.focus({ preventScroll: true });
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
            { label: 'Servicios', href: '/#servicios' },
            { label: 'Edredones, mantas, cortinas y estores' },
          ]}
          onNavigate={onNavigate}
          kicker="Lavado y secado en gran formato · Desmontaje y colocación de cortinas"
          title={SERVICIO_TEXTILES_HOGAR_DATA.h1}
          description={SERVICIO_TEXTILES_HOGAR_DATA.subtituloCabecera}
          mobileDescription="Lavado y secado completo hasta el núcleo en Vigo para nórdicos, mantas, estores de tela y cortinas con servicio de desmontaje y colocación."
          note={SERVICIO_TEXTILES_HOGAR_DATA.aclaracionServicio}
          mobileNoteLabel="Nota sobre valoración y estores de tela"
          mobileNoteHideLabel="Ocultar aclaración del servicio"
          whatsappHref={whatsappUrl}
          whatsappLabel="Consultar pieza con Mimo"
          onWhatsAppClick={() =>
            trackWhatsAppClick(SERVICIO_TEXTILES_HOGAR_DATA.url, 'service_detail', {
              service_id: 'textiles-hogar',
            })
          }
          secondaryAction={{
            label: 'Tiendas, puntos y desmontaje',
            href: '#puntos-entrega-hogar',
            icon: <Store className="w-4 h-4 shrink-0" aria-hidden="true" />,
            isInternalRoute: false,
          }}
          image={{
            src: edredonPlumasImg,
            alt: 'Edredón nórdico de plumas recién lavado y aireado en nuestras instalaciones de gran formato en Vigo',
            caption:
              'Secado completo hasta el núcleo sin apelmazar el plumón. Desmontaje y colocación de cortinajes y arreglos de bajos en taller propio.',
            fallbackTitle: 'Edredones, mantas, cortinas y estores en Vigo',
            fallbackSubtitle: 'Lavado y secado completo en gran formato en Tintorería Mimos',
          }}
        />

        {/* 2. VITRINA INTERACTIVA EN 4 ESPECIALIDADES DE HOGAR */}
        <section
          aria-labelledby="textiles-especialidades-heading"
          className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Cada textil del hogar tratado según su relleno y tejido
              </p>
              <h2
                id="textiles-especialidades-heading"
                className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Edredones, cortinas, estores de tela, mantas y fundas desenfundables
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                Toca cada especialidad para ver cómo trabajamos la pieza y resolver dudas concretas antes de traerla o concertar visita.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Selector izquierda */}
              <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {SERVICIO_TEXTILES_HOGAR_DATA.especialidades.map((item) => {
                  const meta =
                    SPECIALTY_VISUAL_META[item.id] ?? SPECIALTY_VISUAL_META.edredones;
                  const Icon = meta.icon;
                  const isSelected = activeSpec.id === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`textiles-tab-${item.id}`}
                      type="button"
                      aria-pressed={isSelected}
                      aria-controls="textiles-specialty-panel"
                      onClick={() => setActiveSpecId(item.id)}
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
                          {item.tituloCorto}
                        </p>
                        <p className="text-xs mt-0.5 truncate text-slate-600">
                          {item.tejidos}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Vitrina viva derecha */}
              <div
                id="textiles-specialty-panel"
                role="region"
                aria-labelledby={`textiles-tab-${activeSpec.id}`}
                className="lg:col-span-7"
              >
                <AnimatePresence mode="wait">
                  <motion.article
                    key={activeSpec.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-2xl bg-[#FAF9F6] border border-slate-200/80 overflow-hidden"
                  >
                    <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden bg-[#F4F9FE]">
                      {!showcaseImgError[activeSpec.id] ? (
                        <img
                          src={activeMeta.image}
                          alt={activeMeta.alt}
                          width={1200}
                          height={896}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setShowcaseImgError((prev) => ({
                              ...prev,
                              [activeSpec.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-[#002147] font-semibold p-6 text-center bg-[#F4F9FE]">
                          {activeSpec.titulo}
                        </div>
                      )}
                    </div>

                    <div className="p-6 sm:p-8 space-y-5">
                      <div className="space-y-2">
                        <p className="text-xs font-mono font-medium text-[#0C65A1]">
                          {activeSpec.tejidos}
                        </p>
                        <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                          {activeSpec.titulo}
                        </h3>
                        <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                          {activeSpec.descripcion}
                        </p>
                      </div>

                      <ul className="space-y-2.5 border-t border-slate-200/80 pt-4">
                        {activeSpec.claves.map((clave) => (
                          <li
                            key={clave}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{clave}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="rounded-xl bg-white border border-slate-200/80 p-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
                        {activeSpec.avisoHonesto}
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                        <button
                          type="button"
                          onClick={() => selectSpecialtyAndConsult(activeSpec.id)}
                          className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Consultar esta pieza</span>
                        </button>

                        {activeSpec.id === 'mantas-fundas' ? (
                          <a
                            href="/limpieza-sofas-vigo"
                            onClick={(e) => onNavigate('/limpieza-sofas-vigo', e)}
                            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline sm:whitespace-nowrap shrink-0 transition-colors"
                          >
                            <span>¿Sofá fijo? Ver limpieza a domicilio</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </a>
                        ) : (
                          <a
                            href="/arreglos-de-ropa-vigo"
                            onClick={(e) => onNavigate('/arreglos-de-ropa-vigo', e)}
                            className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline sm:whitespace-nowrap shrink-0 transition-colors"
                          >
                            <span>¿Necesita costura o bajos?</span>
                            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.article>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SECADO EN GRAN FORMATO FRENTE A LA HUMEDAD DE VIGO */}
        <section
          aria-labelledby="secado-humedad-heading"
          className="py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div className="max-w-3xl space-y-2">
                <div className="flex items-center gap-2 text-[#0C65A1]">
                  <Droplets className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <p className="text-xs sm:text-sm font-semibold">
                    Humedad media del 77 % en Vigo · Secado en gran formato
                  </p>
                </div>
                <h2
                  id="secado-humedad-heading"
                  className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                >
                  Por qué un nórdico de plumas o unas cortinas no se secan bien en casa
                </h2>
              </div>

              <a
                href="/blog/como-lavar-edredon-de-plumas-guia-practica"
                onClick={(e) =>
                  onNavigate('/blog/como-lavar-edredon-de-plumas-guia-practica', e)
                }
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline sm:whitespace-nowrap shrink-0 transition-colors"
              >
                <span>Leer guía técnica de edredones</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Columna izquierda: En casa */}
              <article className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-5">
                <div className="flex items-start gap-3">
                  <ShieldAlert
                    className="w-6 h-6 text-[#9E440E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                      {SERVICIO_TEXTILES_HOGAR_DATA.problemaCasaVsMimos.enCasa.titulo}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {SERVICIO_TEXTILES_HOGAR_DATA.problemaCasaVsMimos.enCasa.subtitulo}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {SERVICIO_TEXTILES_HOGAR_DATA.problemaCasaVsMimos.enCasa.puntos.map((pt) => (
                    <li
                      key={pt.titulo}
                      className="rounded-xl bg-[#FAF9F6] border border-slate-200/80 p-4 flex items-start gap-3"
                    >
                      <XCircle
                        className="w-5 h-5 text-[#9E440E] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#002147]">{pt.titulo}</p>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {pt.detalle}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>

              {/* Columna derecha: En Mimos */}
              <article className="rounded-2xl border border-[#0C65A1]/25 bg-[#F4F9FE] p-6 sm:p-8 space-y-5">
                <div className="flex items-start gap-3">
                  <Sparkles
                    className="w-6 h-6 text-[#0C65A1] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                      {SERVICIO_TEXTILES_HOGAR_DATA.problemaCasaVsMimos.enMimos.titulo}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 mt-1">
                      {SERVICIO_TEXTILES_HOGAR_DATA.problemaCasaVsMimos.enMimos.subtitulo}
                    </p>
                  </div>
                </div>

                <ul className="space-y-3.5">
                  {SERVICIO_TEXTILES_HOGAR_DATA.problemaCasaVsMimos.enMimos.puntos.map((pt) => (
                    <li
                      key={pt.titulo}
                      className="rounded-xl bg-white border border-slate-200/80 p-4 flex items-start gap-3"
                    >
                      <CheckCircle2
                        className="w-5 h-5 text-[#0C65A1] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#002147]">{pt.titulo}</p>
                        <p className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                          {pt.detalle}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* 4. DOBLE VENTAJA MIMOS: DESMONTAJE DE CORTINAS + TALLER PROPIO DE COSTURA */}
        <section
          aria-labelledby="doble-ventaja-heading"
          className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Dos soluciones que rara vez encontrarás juntas en Vigo
              </p>
              <h2
                id="doble-ventaja-heading"
                className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Vamos a tu casa a desmontar y volver a colgar cortinas, y reparamos bajos o fundas en taller propio
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bloque A: Desmontaje y colocación de cortinas */}
              <article className="rounded-2xl bg-[#F4F9FE] border border-slate-200/80 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 text-[#0C65A1]">
                    <Home className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs font-medium">
                      01 ·{' '}
                      {
                        SERVICIO_TEXTILES_HOGAR_DATA.ventajasDiferenciales.retiradaCortinas
                          .subtitulo
                      }
                    </span>
                  </div>
                  <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]">
                    {
                      SERVICIO_TEXTILES_HOGAR_DATA.ventajasDiferenciales.retiradaCortinas
                        .titulo
                    }
                  </h3>
                  <p className="text-sm text-slate-700 leading-[1.65]">
                    {
                      SERVICIO_TEXTILES_HOGAR_DATA.ventajasDiferenciales.retiradaCortinas
                        .descripcion
                    }
                  </p>
                  <ul className="space-y-2.5 pt-3 border-t border-slate-200/80">
                    {SERVICIO_TEXTILES_HOGAR_DATA.ventajasDiferenciales.retiradaCortinas.detalles.map(
                      (det) => (
                        <li
                          key={det}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{det}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => selectSpecialtyAndConsult('cortinas')}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer self-start sm:whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Consultar retirada y colocación de cortinas</span>
                </button>
              </article>

              {/* Bloque B: Taller propio de costura */}
              <article className="rounded-2xl bg-[#FAF9F6] border border-slate-200/80 text-[#002147] p-6 sm:p-8 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-2.5 text-[#0C65A1]">
                    <Scissors className="w-5 h-5 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-xs font-medium">
                      02 ·{' '}
                      {
                        SERVICIO_TEXTILES_HOGAR_DATA.ventajasDiferenciales.costuraHogar
                          .subtitulo
                      }
                    </span>
                  </div>
                  <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]">
                    {SERVICIO_TEXTILES_HOGAR_DATA.ventajasDiferenciales.costuraHogar.titulo}
                  </h3>
                  <p className="text-sm text-slate-600 leading-[1.65]">
                    {
                      SERVICIO_TEXTILES_HOGAR_DATA.ventajasDiferenciales.costuraHogar
                        .descripcion
                    }
                  </p>
                  <ul className="space-y-2.5 pt-3 border-t border-slate-200/80">
                    {SERVICIO_TEXTILES_HOGAR_DATA.ventajasDiferenciales.costuraHogar.detalles.map(
                      (det) => (
                        <li
                          key={det}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                        >
                          <CheckCircle2
                            className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{det}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <a
                  href="/arreglos-de-ropa-vigo"
                  onClick={(e) => onNavigate('/arreglos-de-ropa-vigo', e)}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-sm px-6 py-3 rounded-full transition-colors self-start sm:whitespace-nowrap"
                >
                  <span>Ver catálogo de costura y confección</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </article>
            </div>
          </div>
        </section>

        {/* 5. CONSULTOR GUIADO DE WHATSAPP + TRANSPARENCIA DE PRESUPUESTO */}
        <section
          id="consulta-textiles-hogar"
          aria-labelledby="consultor-textiles-heading"
          className="scroll-mt-20 py-12 sm:py-16 lg:py-22 bg-[#F4F9FE] border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 space-y-2.5">
              <div className="flex items-center gap-3">
                <img
                  src="/images/ositos/osito-edredones.webp"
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
                  Consulta directa con Mimo · WhatsApp {CONTACT_INFO.whatsappNumber}
                </p>
              </div>
              <h2
                id="consultor-textiles-heading"
                className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Prepara tu consulta por WhatsApp en 20 segundos
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                Elige la pieza, medida o modalidad y abre el chat con Mimo sin cargar antes con piezas grandes hasta confirmar valoración.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Configurador */}
              <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-5">
                <p role="status" aria-live="polite" className="sr-only">
                  {consultNotice}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="ht-piece-type"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      1. Tipo de pieza
                    </label>
                    <select
                      ref={pieceSelectRef}
                      id="ht-piece-type"
                      value={tipoPieza}
                      onChange={(e) => setTipoPieza(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-base lg:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                    >
                      {PIECE_TYPES.map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ht-size"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      2. Medida o volumen aproximado
                    </label>
                    <select
                      id="ht-size"
                      value={medidaCantidad}
                      onChange={(e) => setMedidaCantidad(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-base lg:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                    >
                      {SIZE_OR_QTY_OPTIONS.map((s) => (
                        <option key={s} value={s}>
                          {s}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ht-material"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      3. Relleno o tejido
                    </label>
                    <select
                      id="ht-material"
                      value={materialDetalle}
                      onChange={(e) => setMaterialDetalle(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-base lg:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                    >
                      {MATERIAL_OPTIONS.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ht-extra"
                      className="block text-sm font-medium text-[#002147] mb-1.5"
                    >
                      4. Servicio adicional o necesidad
                    </label>
                    <select
                      id="ht-extra"
                      value={servicioExtra}
                      onChange={(e) => setServicioExtra(e.target.value)}
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-base lg:text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                    >
                      {EXTRA_SERVICE_OPTIONS.map((ex) => (
                        <option key={ex} value={ex}>
                          {ex}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ht-delivery"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    5. Tienda de entrega o visita a domicilio
                  </label>
                  <select
                    id="ht-delivery"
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
                    htmlFor="ht-notes"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    Notas opcionales (barrio/localidad si es desmontaje o recogida, nº de estores, manchas...)
                  </label>
                  <textarea
                    id="ht-notes"
                    rows={2}
                    value={observaciones}
                    onChange={(e) => setObservaciones(e.target.value)}
                    placeholder="Ej.: 2 nórdicos de plumas (150 cm) y 4 paños de cortina de salón en Coia para desmontar..."
                    className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-base lg:text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick(
                        SERVICIO_TEXTILES_HOGAR_DATA.url,
                        'service_detail',
                        { service_id: 'textiles-hogar-builder' }
                      )
                    }
                    className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm sm:text-base py-3 px-6 rounded-full transition-colors sm:whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Abrir WhatsApp con esta consulta</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="min-h-[48px] inline-flex items-center justify-center gap-1.5 border border-slate-300 bg-white hover:border-[#002147] px-5 py-3 rounded-full text-xs sm:text-sm font-medium text-[#002147] cursor-pointer transition-colors whitespace-nowrap shrink-0"
                  >
                    {copyStatus === 'copied' ? (
                      <>
                        <Check className="w-4 h-4 text-[#13733B]" aria-hidden="true" />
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
                    <span className="sr-only">Texto de consulta copiado al portapapeles.</span>
                  )}
                  {copyStatus === 'error' && (
                    <p className="text-xs text-[#9E440E] font-medium">
                      No se pudo copiar automáticamente en este navegador; pulsa «Abrir WhatsApp con esta consulta» para enviar el mensaje directamente.
                    </p>
                  )}
                </div>
              </div>

              {/* Barra lateral: Transparencia de valoración */}
              <aside className="lg:col-span-5 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs font-semibold text-[#0C65A1]">
                    Sin precios cerrados a ciegas
                  </p>
                  <h3 className="font-editorial-display text-xl font-medium text-[#002147] tracking-[-0.015em]">
                    Cómo calculamos el presupuesto de tus textiles
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Te orientamos al instante por WhatsApp y confirmamos el importe en tienda o visita según estos cuatro factores reales:
                  </p>
                </div>

                <dl className="divide-y divide-slate-200/80">
                  {SERVICIO_TEXTILES_HOGAR_DATA.criteriosPresupuesto.map((criterio, idx) => (
                    <div key={criterio.titulo} className="py-3.5 first:pt-0 last:pb-0">
                      <dt className="text-sm font-semibold text-[#002147] flex items-center gap-2">
                        <span className="font-mono text-xs text-[#0C65A1]">0{idx + 1}</span>
                        <span>{criterio.titulo}</span>
                      </dt>
                      <dd className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {criterio.detalle}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="pt-3 border-t border-slate-200/80 space-y-2">
                  <p className="text-xs font-semibold text-[#002147]">
                    Consejos prácticos antes de entregar o guardar:
                  </p>
                  <ul className="space-y-1.5">
                    {SERVICIO_TEXTILES_HOGAR_DATA.consejosEntregaYGuarda.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-[#0C65A1] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 6. RESEÑAS REALES + RED FÍSICA DE TIENDAS Y PUNTOS */}
        <section
          id="puntos-entrega-hogar"
          aria-labelledby="resenas-hogar-heading"
          className="scroll-mt-20 py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="text-xs sm:text-sm font-semibold text-[#0C65A1] mb-1">
                    Opiniones reales de clientes en Google
                  </p>
                  <h2
                    id="resenas-hogar-heading"
                    className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                  >
                    Experiencias reales con cortinajes, colada y entregas en Vigo
                  </h2>
                </div>
                <a
                  href={CONTACT_INFO.googleReviewsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#002147] hover:text-[#0C65A1] hover:underline whitespace-nowrap shrink-0 transition-colors"
                >
                  <span>Ver todas las reseñas en Google</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {orderedReviews.map((resena) => (
                  <blockquote
                    key={resena.autor}
                    className="rounded-2xl bg-[#FAF9F6] border border-slate-200/80 p-6 flex flex-col justify-between space-y-4"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs text-slate-600">
                        <span
                          className="text-amber-700 font-semibold tracking-tight"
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

            <div className="pt-10 border-t border-slate-200/80">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <h2 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em]">
                    3 tiendas propias en Vigo, {PUNTOS_COLABORADORES.length} puntos colaboradores y recogida a domicilio
                  </h2>
                  <p className="text-sm text-slate-600 mt-1.5">
                    Sin importe mínimo en tiendas ni puntos de proximidad; recogida o retirada de cortinajes a domicilio bajo consulta.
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
                      className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 space-y-2 flex flex-col justify-between"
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
                        <p className="text-xs text-slate-600">{t.horario.resumen}</p>
                      </div>
                      <div className="pt-2 border-t border-slate-200/70 flex flex-wrap items-center justify-between gap-2 text-xs">
                        <a
                          href={`tel:+34${t.telefono}`}
                          onClick={() =>
                            trackPhoneClick(SERVICIO_TEXTILES_HOGAR_DATA.url, 'store_card', {
                              store_id: t.id,
                            })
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

              <div className="rounded-2xl border border-slate-200/80 bg-[#F4F9FE] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <Truck className="w-5 h-5 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    <strong className="text-[#002147] font-semibold">Puntos colaboradores y domicilio:</strong> entrega cómoda en{' '}
                    {PUNTOS_COLABORADORES.map((p) => `${p.localidad} (${p.nombre_comercio})`).join(', ')}{' '}
                    y servicio a domicilio sujeto a importe mínimo y zona.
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

        {/* 7. PREGUNTAS FRECUENTES */}
        <section
          aria-labelledby="faq-textiles-heading"
          className="py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 sm:mb-10 space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Dudas habituales antes de entregar tus piezas
              </p>
              <h2
                id="faq-textiles-heading"
                className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Preguntas frecuentes sobre edredones, mantas, cortinas y estores en Vigo
              </h2>
            </div>

            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {SERVICIO_TEXTILES_HOGAR_DATA.preguntasFrecuentes.map((faq) => (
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
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-6 space-y-1">
              <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                ¿Buscas alfombras, sofás tapizados fijos o arreglos de costura?
              </h2>
              <p className="text-sm text-slate-600">
                Accede directamente a cada especialidad dedicada en Tintorería Mimos Vigo:
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
              {SERVICIO_TEXTILES_HOGAR_DATA.enlacesRelacionados.map((rel) => (
                <a
                  key={rel.href}
                  href={rel.href}
                  onClick={(e) => onNavigate(rel.href, e)}
                  className="p-6 rounded-2xl border border-slate-200/80 hover:border-[#0C65A1] bg-[#FAF9F6] flex flex-col justify-between group transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-base font-semibold text-[#002147] group-hover:text-[#0C65A1] transition-colors">
                        {rel.titulo}
                      </h3>
                      <ArrowUpRight className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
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
                      SERVICIO_TEXTILES_HOGAR_DATA.url,
                      'service_detail_footer',
                      { service_id: 'textiles-hogar' }
                    )
                  }
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors sm:whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Consultar pieza con Mimo</span>
                </a>
                <a
                  href={CONTACT_INFO.phoneHref}
                  onClick={() =>
                    trackPhoneClick(SERVICIO_TEXTILES_HOGAR_DATA.url, 'service_detail')
                  }
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-sm px-5 py-3 rounded-full transition-colors sm:whitespace-nowrap"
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
    </MotionConfig>
  );
};
