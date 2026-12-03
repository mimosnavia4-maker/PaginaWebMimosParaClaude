import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Layers,
  MessageCircle,
  Phone,
  Ruler,
  Scissors,
  ShieldAlert,
  Store,
  Truck,
} from 'lucide-react';
import reparacionAlfombrasImg from '../assets/images/reparacion_alfombras_flecos_1794732541809.webp';
import { SERVICIO_REPARACION_ALFOMBRAS_DATA } from '../data/servicePagesData';
import {
  TIENDAS_PROPIAS,
  PUNTOS_COLABORADORES,
  RESENAS_REALES,
  CONTACT_INFO,
  ZONAS_SERVICIO,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import { trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';
import { PageHeroLight } from './PageHeroLight';

interface CarpetRepairPageProps {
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

const REPAIR_MODALITIES = [
  {
    id: 'solo-reparacion' as const,
    value: 'Solo reparación (sin necesidad de limpieza previa)',
    shortLabel: 'Solo reparación',
  },
  {
    id: 'limpieza-mas-reparacion' as const,
    value: 'Limpieza en taller + reparación en el mismo encargo',
    shortLabel: 'Limpieza + reparación',
  },
];

const REPAIR_WORK_TYPES = [
  {
    specId: 'flecos',
    value: 'Flecos sueltos, rotos o desgastados en cabeceras',
    shortLabel: 'Flecos sueltos o rotos',
  },
  {
    specId: 'feston-ribete',
    value: 'Festón lateral, ribete o borde perimetral abierto',
    shortLabel: 'Festón y ribetes laterales',
  },
  {
    specId: 'esquinas-descosidos',
    value: 'Esquinas abiertas o descosidos entre borde y cabecera',
    shortLabel: 'Esquinas y descosidos',
  },
  {
    specId: 'roturas-valoracion',
    value: 'Rotura puntual, polilla o daño complejo (para valorar viabilidad)',
    shortLabel: 'Roturas o daños a valorar',
  },
];

const TRAMO_PRESETS: { label: string; value: string; unit: 'cm' | 'm' }[] = [
  { label: 'No lo medí aún', value: '', unit: 'cm' },
  { label: '1 esquina (~30 cm)', value: '30', unit: 'cm' },
  { label: '1 extremo (~1,70 m)', value: '1,70', unit: 'm' },
  { label: '2 extremos (~3,40 m)', value: '3,40', unit: 'm' },
];

const RUG_TYPES = [
  {
    value: 'Lana o anudada a mano / oriental / persa',
    shortLabel: 'Lana / oriental',
  },
  {
    value: 'Kilim, algodón o tejido plano',
    shortLabel: 'Kilim / algodón',
  },
  {
    value: 'Sintética / alfombra de salón',
    shortLabel: 'Sintética / salón',
  },
  {
    value: 'No estoy seguro / Sin etiqueta (envío foto del frente y reverso)',
    shortLabel: 'No estoy seguro',
  },
];

const DELIVERY_MODES = [
  {
    value: 'Entrega y recogida en Tienda Navia (C/ Teixugueiras, 11)',
    shortLabel: 'Tienda Navia',
  },
  {
    value: 'Entrega y recogida en Tienda Venezuela (Rúa de Venezuela, 29, Entreplanta)',
    shortLabel: 'Tienda Venezuela',
  },
  {
    value: 'Entrega y recogida en Tienda Gregorio Espino (Avda. Gregorio Espino, 42)',
    shortLabel: 'Gregorio Espino',
  },
  {
    value: 'Quiero consultar recogida y entrega a domicilio (con Mimo)',
    shortLabel: 'Recogida en casa',
  },
];

export const CarpetRepairPage: React.FC<CarpetRepairPageProps> = ({ onNavigate }) => {
  const [activeSpecId, setActiveSpecId] = useState<string>(
    SERVICIO_REPARACION_ALFOMBRAS_DATA.especialidades[0].id
  );
  const [activeModeId, setActiveModeId] = useState<'solo-reparacion' | 'limpieza-mas-reparacion'>(
    'solo-reparacion'
  );
  const [mobileGuideTab, setMobileGuideTab] = useState<'fotos' | 'criterios'>('fotos');

  const [modalidad, setModalidad] = useState(REPAIR_MODALITIES[0].value);
  const [trabajoNecesario, setTrabajoNecesario] = useState(REPAIR_WORK_TYPES[0].value);
  const [tramoAfectado, setTramoAfectado] = useState('');
  const [unidadTramo, setUnidadTramo] = useState<'cm' | 'm'>('cm');
  const [tipoAlfombra, setTipoAlfombra] = useState(RUG_TYPES[0].value);
  const [localidad, setLocalidad] = useState('Vigo');
  const [formaEntrega, setFormaEntrega] = useState(DELIVERY_MODES[0].value);
  const [notas, setNotas] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'fallback'>('idle');

  const buildRepairWhatsAppMessage = () => {
    const cleanTramo = tramoAfectado.trim();
    const tramoTexto = cleanTramo
      ? /[a-zA-Z]/.test(cleanTramo)
        ? cleanTramo
        : `${cleanTramo} ${unidadTramo}`
      : 'pendiente de medir (te lo indico con la foto)';

    const lines = [
      'Hola, Mimo. Quiero consultar la reparación o restauración de una alfombra para que la valore el restaurador.',
      `Modalidad: ${modalidad}`,
      `Trabajo necesario: ${trabajoNecesario}`,
      `Tramo o lados afectados: ${tramoTexto}`,
      `Tipo de alfombra: ${tipoAlfombra}`,
      `Localidad: ${localidad}`,
      `Entrega o recogida: ${formaEntrega}`,
    ];
    if (notas.trim()) {
      lines.push(`Observaciones: ${notas.trim()}`);
    }
    lines.push(
      'Ahora mismo te paso en este chat: 1) foto general de la alfombra, 2) primer plano del fleco/borde/daño y 3) foto del reverso.'
    );
    return lines.join('\n');
  };

  const whatsappUrl = buildMimoWhatsAppUrl(buildRepairWhatsAppMessage());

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
    const message = buildRepairWhatsAppMessage();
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

  const scrollToFormWithPreset = (
    specId?: string,
    mode?: 'solo-reparacion' | 'limpieza-mas-reparacion'
  ) => {
    const matchedWork = REPAIR_WORK_TYPES.find((w) => w.specId === specId);
    if (matchedWork) {
      setTrabajoNecesario(matchedWork.value);
    }
    if (mode === 'solo-reparacion') {
      setModalidad(REPAIR_MODALITIES[0].value);
    } else if (mode === 'limpieza-mas-reparacion') {
      setModalidad(REPAIR_MODALITIES[1].value);
    }
    scrollToSection('consulta-reparacion-alfombra');
  };

  const isComarca =
    COMARCA_LOCALIDADES.has(localidad) || localidad === 'Otra localidad cercana a Vigo';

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
          { label: 'Limpieza de alfombras', href: '/limpieza-alfombras-vigo' },
          { label: 'Reparación de alfombras en Vigo' },
        ]}
        onNavigate={onNavigate}
        kicker="Solo reparación o limpieza + arreglo · Restaurador especialista colaborador"
        title={SERVICIO_REPARACION_ALFOMBRAS_DATA.h1}
        mobileDescription="Frena el deshilachado antes de que alcance el tejido: contrata solo reparación o limpieza + arreglo en nuestras 3 tiendas propias de Vigo o a domicilio."
        description={SERVICIO_REPARACION_ALFOMBRAS_DATA.subtituloCabecera}
        note={SERVICIO_REPARACION_ALFOMBRAS_DATA.aclaracionOperativa}
        mobileNoteLabel="¿Cómo trabaja el restaurador colaborador? Ver nota"
        mobileNoteHideLabel="Ocultar nota sobre el restaurador"
        whatsappHref={whatsappUrl}
        whatsappLabel="Consultar reparación por WhatsApp"
        onWhatsAppClick={() =>
          trackWhatsAppClick(SERVICIO_REPARACION_ALFOMBRAS_DATA.url, 'service_detail', {
            service_id: 'reparacion-alfombras',
          })
        }
        secondaryAction={{
          label: 'Preparar consulta con fotos',
          href: '#consulta-reparacion-alfombra',
          icon: <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />,
          isInternalRoute: false,
        }}
        image={{
          src: reparacionAlfombrasImg,
          sizes: '(max-width: 1023px) 100vw, 42vw',
          alt: 'Trabajo artesanal de remate de flecos y festón lateral sobre una alfombra tejida en mesa de restauración',
          caption:
            'Remate de flecos, festón perimetral y refuerzo de esquinas valorados por restaurador especialista colaborador.',
          fallbackTitle: 'Reparación y restauración de alfombras en Vigo',
          fallbackSubtitle: 'Recepción en 3 tiendas propias y recogida concertada a domicilio',
        }}
        extraContent={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs font-medium text-slate-600">
            <button
              type="button"
              onClick={() => {
                setMobileGuideTab('fotos');
                scrollToSection('guia-fotos-valoracion');
              }}
              className="inline-flex items-center min-h-[44px] hover:text-[#0C65A1] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              Qué 4 fotos necesita el restaurador ↓
            </button>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="/limpieza-alfombras-vigo"
              onClick={(e) => onNavigate('/limpieza-alfombras-vigo', e)}
              className="inline-flex items-center gap-1 min-h-[44px] hover:text-[#0C65A1] underline-offset-4 hover:underline transition-colors"
            >
              <span>Ver limpieza de alfombras</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        }
      />

      {/* 2. MODALIDADES FLEXIBLES Y CATÁLOGO DE DAÑOS (#FFFFFF, DOM único sin ocultar contenido SEO en escritorio) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {/* Bloque A: Solo reparación vs Limpieza + Reparación */}
          <div className="space-y-5 sm:space-y-7">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
                Contratación flexible según tu pieza
              </p>
              <h2 className="font-editorial-display text-[1.7rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] leading-[1.15] text-balance">
                Elige solo reparación o combina limpieza + arreglo en un viaje
              </h2>
            </div>

            {/* Selector móvil de 2 pestañas; en escritorio ambas opciones visibles lado a lado */}
            <div
              role="tablist"
              aria-label="Modalidades de contratación de reparación"
              className="grid grid-cols-2 border-b border-slate-200 md:hidden"
            >
              {SERVICIO_REPARACION_ALFOMBRAS_DATA.modalidades.map((mode) => {
                const isSelected = mode.id === activeModeId;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => {
                      setActiveModeId(mode.id);
                      const matched = REPAIR_MODALITIES.find((m) => m.id === mode.id);
                      if (matched) setModalidad(matched.value);
                    }}
                    className={`min-h-[44px] px-2 py-2.5 text-xs font-medium text-center border-b-2 -mb-px transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#002147] text-[#002147] font-semibold'
                        : 'border-transparent text-slate-600 hover:text-[#002147]'
                    }`}
                  >
                    {mode.id === 'solo-reparacion' ? 'Solo reparación' : 'Limpieza + arreglo'}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {SERVICIO_REPARACION_ALFOMBRAS_DATA.modalidades.map((mode) => {
                const isSelected = mode.id === activeModeId;
                const isCombined = mode.id === 'limpieza-mas-reparacion';
                return (
                  <article
                    key={mode.id}
                    className={`rounded-2xl border p-5 sm:p-7 flex-col justify-between space-y-5 ${
                      isCombined
                        ? 'border-[#0C65A1]/25 bg-[#F4F9FE]'
                        : 'border-slate-200/80 bg-[#FAF9F6]'
                    } ${isSelected ? 'flex' : 'hidden md:flex'}`}
                  >
                    <div className="space-y-3">
                      <p className="text-xs font-medium text-[#0C65A1]">
                        {mode.etiqueta}
                      </p>
                      <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] leading-snug">
                        {mode.titulo}
                      </h3>
                      <p className="text-sm sm:text-[15px] text-slate-700 leading-[1.65]">
                        {mode.resumen}
                      </p>

                      <ul className="space-y-2.5 pt-3 border-t border-slate-200/70">
                        {mode.puntos.map((pt) => (
                          <li
                            key={pt}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed"
                          >
                            <CheckCircle2
                              className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveModeId(mode.id);
                          scrollToFormWithPreset(activeSpecId, mode.id);
                        }}
                        className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>
                          {isCombined
                            ? 'Pedir limpieza + reparación'
                            : 'Consultar solo reparación'}
                        </span>
                      </button>

                      {isCombined && (
                        <a
                          href="/limpieza-alfombras-vigo"
                          onClick={(e) => onNavigate('/limpieza-alfombras-vigo', e)}
                          className="inline-flex items-center justify-center sm:justify-start gap-1.5 min-h-[44px] text-xs sm:text-sm font-medium text-[#0C65A1] hover:underline whitespace-nowrap"
                        >
                          <span>Ver limpieza de alfombras</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Bloque B: Qué daños valoramos (Móvil con chips de 1 toque / Escritorio 4 casos abiertos en 2×2) */}
          <div className="pt-10 sm:pt-12 border-t border-slate-200/80 space-y-5 sm:space-y-7">
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
                Actuación temprana para frenar el deterioro del nudo
              </p>
              <h2 className="font-editorial-display text-[1.7rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] leading-[1.15] text-balance">
                Qué daños de alfombra valoramos con nuestro restaurador colaborador
              </h2>
            </div>

            {/* Conmutador táctil en móvil para no apilar 4 tarjetas largas */}
            <div
              role="tablist"
              aria-label="Especialidades de reparación de alfombras"
              className="grid grid-cols-2 gap-2 md:hidden"
            >
              {SERVICIO_REPARACION_ALFOMBRAS_DATA.especialidades.map((spec) => {
                const isActive = spec.id === activeSpecId;
                return (
                  <button
                    key={spec.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setActiveSpecId(spec.id);
                      const matchedWork = REPAIR_WORK_TYPES.find((w) => w.specId === spec.id);
                      if (matchedWork) setTrabajoNecesario(matchedWork.value);
                    }}
                    className={`min-h-[48px] px-3 py-2 rounded-full text-xs font-medium leading-snug transition-colors cursor-pointer border text-center flex items-center justify-center ${
                      isActive
                        ? 'bg-[#002147] text-white border-[#002147]'
                        : 'bg-[#FAF9F6] text-[#002147] border-slate-200 hover:border-[#0C65A1]'
                    }`}
                  >
                    {spec.tituloCorto}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              {SERVICIO_REPARACION_ALFOMBRAS_DATA.especialidades.map((spec) => {
                const isActive = spec.id === activeSpecId;
                return (
                  <article
                    key={spec.id}
                    className={`rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 sm:p-7 flex-col justify-between space-y-5 ${
                      isActive ? 'flex' : 'hidden md:flex'
                    }`}
                  >
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-medium text-[#0C65A1] mb-1">
                          {spec.soporte}
                        </p>
                        <h3 className="font-editorial-display text-xl sm:text-[1.35rem] font-medium text-[#002147] leading-snug">
                          {spec.titulo}
                        </h3>
                      </div>

                      <p className="text-sm text-slate-600 leading-[1.65]">
                        {spec.descripcion}
                      </p>

                      <div className="space-y-2 pt-1">
                        <p className="text-[11px] uppercase tracking-[0.06em] font-semibold text-[#002147]">
                          Situaciones habituales que revisamos
                        </p>
                        <ul className="space-y-1.5">
                          {spec.causasHabituales.map((causa) => (
                            <li
                              key={causa}
                              className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 leading-relaxed"
                            >
                              <Scissors
                                className="w-3.5 h-3.5 text-[#0C65A1] shrink-0 mt-1"
                                aria-hidden="true"
                              />
                              <span>{causa}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-200/80">
                      <div className="flex items-start gap-2 text-xs text-slate-700 leading-relaxed">
                        <ShieldAlert
                          className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <p>
                          <strong className="font-semibold text-[#002147]">
                            Criterio del restaurador:
                          </strong>{' '}
                          {spec.criterioRestaurador}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveSpecId(spec.id);
                          scrollToFormWithPreset(spec.id, activeModeId);
                        }}
                        className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-[#002147] hover:bg-[#002147] hover:text-white text-[#002147] font-semibold text-xs sm:text-sm px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                      >
                        <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />
                        <span>Valorar este caso con fotos</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. CÓMO FUNCIONA EN 4 PASOS + VIABILIDAD DEL REVERSO (#FAF9F6, DOM único responsive) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 sm:space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
              Operativa transparente de principio a fin
            </p>
            <h2 className="font-editorial-display text-[1.7rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] leading-[1.15] text-balance">
              Cómo gestionamos la reparación con nuestro restaurador colaborador
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
              En Tintorería Mimos recepcionamos tu pieza cómodamente en Vigo mientras la intervención artesanal corre a cargo de un especialista en restauración textil.
            </p>
          </div>

          {/* Lista única DOM: en móvil flujo editorial compacto con divide-y; en escritorio 4 columnas con filete superior */}
          <ol className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 md:gap-8 divide-y divide-slate-200/80 md:divide-y-0 border-y md:border-y-0 border-slate-200/80">
            {SERVICIO_REPARACION_ALFOMBRAS_DATA.pasosColaborador.map((paso) => (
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

          {/* Bloque honesto de viabilidad técnica y estado del reverso */}
          <div className="rounded-2xl border border-[#0C65A1]/20 bg-[#F4F9FE] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7 space-y-2.5">
              <p className="text-xs font-medium text-[#0C65A1] uppercase tracking-[0.06em]">
                Honestidad técnica antes de que te desplaces
              </p>
              <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] leading-snug">
                ¿Por qué la viabilidad y el presupuesto los confirma siempre el restaurador?
              </h3>
              <p className="text-sm text-slate-700 leading-[1.7]">
                No todas las alfombras responden igual a la aguja: una alfombra anudada de lana suele consolidar muy bien flecos y festones, mientras que piezas con soporte trasero de látex reseco o cuarteado por los años, humedad podrida o pérdida masiva de trama pueden no admitir costura fiable. Revisamos contigo frente y reverso para decírtelo con claridad antes de empezar.
              </p>
            </div>
            <div className="lg:col-span-5 rounded-2xl bg-white border border-slate-200/80 p-5 sm:p-6 space-y-2.5 text-xs sm:text-sm text-slate-700">
              <p className="font-semibold text-[#002147]">
                Lo que comprobamos antes de aceptar la pieza:
              </p>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Resistencia de la urdimbre y primer nudo junto al borde</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Estado del reverso (yute, algodón o base de goma/látex)</span>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                <span>Si precisa limpieza previa o puede ir directa a reparación</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CONSULTOR TÁCTIL DE WHATSAPP + GUÍA DE FOTOS CON OSITO (#F4F9FE) */}
      <section
        id="consulta-reparacion-alfombra"
        className="py-12 sm:py-16 lg:py-24 bg-[#F4F9FE] border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8 sm:mb-10 space-y-2">
            <div className="inline-flex items-center gap-3">
              <img
                src="/images/ositos/osito-arreglo-alfombras.webp"
                alt=""
                aria-hidden="true"
                width={52}
                height={52}
                decoding="async"
                referrerPolicy="no-referrer"
                className="w-13 h-13 object-contain mix-blend-multiply shrink-0"
              />
              <span className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
                Valoración previa por foto · WhatsApp {CONTACT_INFO.whatsappNumber}
              </span>
            </div>
            <h2 className="font-editorial-display text-[1.75rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] leading-[1.15] text-balance">
              Prepara los datos de tu alfombra para que el restaurador la valore
            </h2>
            <p className="sm:hidden text-sm text-slate-600 leading-[1.65]">
              Marca tu caso en unos segundos para abrir WhatsApp con el resumen listo; dentro del chat podrás adjuntar las fotos del daño y del reverso.
            </p>
            <p className="hidden sm:block text-base text-slate-600 leading-[1.7]">
              Como un enlace de WhatsApp solo abre con texto, prepara aquí tu ficha y justo al entrar en el chat envíanos las fotografías del fleco, borde o rotura y del reverso.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Configurador táctil mobile-first */}
            <div className="lg:col-span-7 rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-8 space-y-5">
              {/* 1. Modalidad (1 toque) */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  1. Modalidad de encargo
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {REPAIR_MODALITIES.map((m) => {
                    const active = modalidad === m.value;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setModalidad(m.value)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#002147] border-[#002147] text-white'
                            : 'bg-[#FAF9F6] border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                        }`}
                      >
                        {m.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Tipo de reparación (1 toque) */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  2. ¿Qué parte necesita reparación?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {REPAIR_WORK_TYPES.map((w) => {
                    const active = trabajoNecesario === w.value;
                    return (
                      <button
                        key={w.specId}
                        type="button"
                        onClick={() => setTrabajoNecesario(w.value)}
                        aria-pressed={active}
                        className={`min-h-[48px] px-3 py-2 rounded-full text-xs sm:text-sm font-medium leading-snug border transition-colors cursor-pointer text-center flex items-center justify-center ${
                          active
                            ? 'bg-[#002147] border-[#002147] text-white'
                            : 'bg-[#FAF9F6] border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                        }`}
                      >
                        {w.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Tramo aproximado con atajos táctiles + teclado numérico */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="rep-tramo"
                    className="text-xs font-semibold text-slate-700"
                  >
                    3. Tramo afectado (opcional)
                  </label>
                  <div className="inline-flex items-center gap-1 p-1 rounded-full bg-[#FAF9F6] border border-slate-200">
                    {(['cm', 'm'] as const).map((unit) => (
                      <button
                        key={unit}
                        type="button"
                        onClick={() => setUnidadTramo(unit)}
                        aria-pressed={unidadTramo === unit}
                        className={`min-h-[44px] min-w-[44px] px-3 py-1 rounded-full text-xs font-mono font-medium transition-colors cursor-pointer ${
                          unidadTramo === unit
                            ? 'bg-[#002147] text-white'
                            : 'text-slate-600 hover:text-[#002147]'
                        }`}
                      >
                        {unit}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Atajos de 1 toque si el usuario no tiene el metro delante */}
                <div className="flex flex-wrap items-center gap-2">
                  {TRAMO_PRESETS.map((preset) => {
                    const active =
                      tramoAfectado === preset.value &&
                      (preset.value === '' || unidadTramo === preset.unit);
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => {
                          setTramoAfectado(preset.value);
                          setUnidadTramo(preset.unit);
                        }}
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

                <input
                  id="rep-tramo"
                  type="text"
                  inputMode="decimal"
                  value={tramoAfectado}
                  onChange={(e) => setTramoAfectado(e.target.value)}
                  placeholder={
                    unidadTramo === 'cm'
                      ? 'Ej.: 40 (o 170 para un lado completo)'
                      : 'Ej.: 1,70 (o 3,40 si son los 2 lados)'
                  }
                  className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-base sm:text-sm text-[#002147] placeholder:text-slate-500 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                />
              </div>

              {/* 4. Tipo de alfombra (1 toque táctil en lugar de ruleta nativa) */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  4. Tipo de alfombra (si se conoce)
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {RUG_TYPES.map((r) => {
                    const active = tipoAlfombra === r.value;
                    return (
                      <button
                        key={r.value}
                        type="button"
                        onClick={() => setTipoAlfombra(r.value)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap truncate ${
                          active
                            ? 'bg-[#002147] border-[#002147] text-white'
                            : 'bg-[#FAF9F6] border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                        }`}
                      >
                        {r.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 5. Localidad */}
              <div>
                <label
                  htmlFor="rep-localidad"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  5. Localidad
                </label>
                <select
                  id="rep-localidad"
                  value={localidad}
                  onChange={(e) => setLocalidad(e.target.value)}
                  className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-base sm:text-sm font-medium text-[#002147] focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                >
                  {ZONAS_SERVICIO.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                  <option value="Otra localidad cercana a Vigo">
                    Otra localidad cercana a Vigo
                  </option>
                </select>
                {isComarca && (
                  <p className="mt-1.5 text-xs text-[#0C65A1]">
                    En {localidad}, la recogida a domicilio está sujeta a ruta e importe mínimo; si prefieres un punto colaborador, confirma primero con Mimo que admita el volumen de tu alfombra.
                  </p>
                )}
              </div>

              {/* 6. Tienda de entrega o recogida (1 toque) */}
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  6. ¿Dónde prefieres entregarla?
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {DELIVERY_MODES.map((d) => {
                    const active = formaEntrega === d.value;
                    return (
                      <button
                        key={d.value}
                        type="button"
                        onClick={() => setFormaEntrega(d.value)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer whitespace-nowrap truncate ${
                          active
                            ? 'bg-[#002147] border-[#002147] text-white'
                            : 'bg-[#FAF9F6] border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                        }`}
                      >
                        {d.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label
                  htmlFor="rep-notas"
                  className="block text-xs font-semibold text-slate-700 mb-1.5"
                >
                  Observaciones (medida total de la alfombra, manchas si añades limpieza...)
                </label>
                <textarea
                  id="rep-notas"
                  rows={2}
                  value={notas}
                  onChange={(e) => setNotas(e.target.value)}
                  placeholder="Ej.: Alfombra de lana de 2,40 × 1,70 m. El aspirador arrancó parte de los flecos de un extremo."
                  className="w-full min-h-[44px] rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-base sm:text-sm text-[#002147] placeholder:text-slate-500 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] transition-colors"
                />
              </div>

              <div className="rounded-xl bg-[#FAF9F6] border border-slate-200/80 px-3.5 py-2.5 flex items-start gap-2 text-xs text-slate-600">
                <Camera className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  En el chat adjunta <strong className="font-semibold text-[#002147]">1) vista general</strong>,{' '}
                  <strong className="font-semibold text-[#002147]">2) primer plano del daño</strong> y{' '}
                  <strong className="font-semibold text-[#002147]">3) reverso</strong> para confirmar viabilidad antes de venir.
                </span>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackWhatsAppClick(
                      SERVICIO_REPARACION_ALFOMBRAS_DATA.url,
                      'service_detail',
                      { service_id: 'reparacion-alfombras-builder' }
                    )
                  }
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm sm:text-base py-3 px-6 rounded-full transition-colors sm:whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Abrir WhatsApp para enviar fotos</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="min-h-[48px] inline-flex items-center justify-center gap-1.5 border border-slate-300 bg-white hover:border-[#002147] px-5 py-3 rounded-full text-xs font-medium text-[#002147] cursor-pointer transition-colors whitespace-nowrap shrink-0"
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
              {copyStatus === 'fallback' && (
                <p role="status" aria-live="polite" className="text-xs text-[#9E440E]">
                  No pudimos copiar el texto automáticamente en este navegador; pulsa directamente el botón verde de WhatsApp para enviarlo.
                </p>
              )}
            </div>

            {/* Barra lateral en DOM único: Qué 4 fotos enviar + De qué depende el presupuesto */}
            <aside id="guia-fotos-valoracion" className="lg:col-span-5 space-y-6">
              {/* Conmutador solo en móvil */}
              <div
                role="tablist"
                aria-label="Guía de fotos y criterios de valoración"
                className="grid grid-cols-2 border-b border-slate-200 bg-white rounded-t-2xl px-4 md:hidden"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mobileGuideTab === 'fotos'}
                  onClick={() => setMobileGuideTab('fotos')}
                  className={`min-h-[44px] px-2 py-2.5 text-xs font-medium text-center border-b-2 -mb-px transition-colors cursor-pointer ${
                    mobileGuideTab === 'fotos'
                      ? 'border-[#002147] text-[#002147] font-semibold'
                      : 'border-transparent text-slate-600 hover:text-[#002147]'
                  }`}
                >
                  Qué 4 fotos enviar
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mobileGuideTab === 'criterios'}
                  onClick={() => setMobileGuideTab('criterios')}
                  className={`min-h-[44px] px-2 py-2.5 text-xs font-medium text-center border-b-2 -mb-px transition-colors cursor-pointer ${
                    mobileGuideTab === 'criterios'
                      ? 'border-[#002147] text-[#002147] font-semibold'
                      : 'border-transparent text-slate-600 hover:text-[#002147]'
                  }`}
                >
                  De qué depende el precio
                </button>
              </div>

              {/* Bloque 1: Qué fotos enviar */}
              <div
                className={`rounded-2xl md:rounded-2xl border border-[#0C65A1]/20 bg-white p-5 sm:p-7 space-y-4 ${
                  mobileGuideTab === 'fotos' ? 'block' : 'hidden md:block'
                }`}
              >
                <div className="flex items-center gap-2 text-[#0C65A1]">
                  <Camera className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                    Qué fotos enviar en el chat
                  </h3>
                </div>

                {/* Esquema visual rápido para distinguir cabecera/fleco, festón lateral, esquina y reverso */}
                <div className="rounded-xl bg-[#F4F9FE] border border-[#0C65A1]/20 p-3.5 space-y-2.5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                    Referencia rápida de partes de la alfombra
                  </p>
                  <div className="rounded-xl bg-white border border-slate-200/80 p-3 flex items-center justify-between gap-3">
                    <div className="relative flex-1 min-w-[140px] border border-dashed border-[#0C65A1] rounded-xl bg-[#FAF9F6] px-3 py-3 text-center">
                      <span className="block text-[10px] font-mono font-semibold text-[#0C65A1] uppercase">
                        ↑ Cabecera / Flecos
                      </span>
                      <span className="block text-[11px] font-semibold text-[#002147] my-1">
                        Festón / ribete lateral ↔
                      </span>
                      <span className="block text-[10px] font-mono text-slate-600">
                        Esquina (unión borde + cabecera)
                      </span>
                    </div>
                    <div className="w-24 shrink-0 rounded-md border border-dashed border-slate-400 bg-[#FAF9F6] px-2 py-3 text-center">
                      <span className="block text-[10px] font-mono font-semibold text-[#002147] uppercase">
                        Reverso
                      </span>
                      <span className="block text-[10px] text-slate-600 mt-1 leading-tight">
                        Nudo, yute o látex
                      </span>
                    </div>
                  </div>
                </div>

                <ul className="divide-y divide-slate-200/80">
                  {SERVICIO_REPARACION_ALFOMBRAS_DATA.fotosNecesarias.map((foto) => (
                    <li key={foto.titulo} className="py-3 first:pt-0 last:pb-0 text-sm space-y-0.5">
                      <p className="font-semibold text-[#002147]">{foto.titulo}</p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {foto.detalle}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Bloque 2: Criterios de valoración */}
              <div
                className={`rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-7 space-y-4 ${
                  mobileGuideTab === 'criterios' ? 'block' : 'hidden md:block'
                }`}
              >
                <div className="flex items-center gap-2 text-[#0C65A1]">
                  <Ruler className="w-5 h-5 shrink-0" aria-hidden="true" />
                  <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                    De qué depende el presupuesto
                  </h3>
                </div>
                <dl className="divide-y divide-slate-200/80">
                  {SERVICIO_REPARACION_ALFOMBRAS_DATA.criteriosValoracion.map((criterio, idx) => (
                    <div key={criterio.titulo} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-sm font-semibold text-[#002147] flex items-center gap-2">
                        <span className="font-mono tabular-nums text-[#0C65A1]">0{idx + 1}</span>
                        <span>{criterio.titulo}</span>
                      </dt>
                      <dd className="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                        {criterio.detalle}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 5. RESEÑAS REALES + 3 TIENDAS PROPIAS Y RECOGIDA (#FFFFFF) */}
      <section
        id="puntos-entrega-reparacion"
        className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
          {/* Opiniones reales de Google */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1] mb-1">
                  Reseñas verificadas en Google · Servicio general en Vigo
                </p>
                <h2 className="font-editorial-display text-[1.7rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em]">
                  Confianza de nuestros clientes en Tintorería Mimos
                </h2>
              </div>
              <a
                href={CONTACT_INFO.googleReviewsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#002147] hover:text-[#0C65A1] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Ver todas las reseñas en Google</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {RESENAS_REALES.map((resena) => (
                <blockquote
                  key={resena.autor}
                  className="rounded-2xl bg-[#FAF9F6] border border-slate-200/80 p-5 sm:p-6 flex flex-col justify-between space-y-4"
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
                    <p className="text-sm text-slate-700 leading-[1.65]">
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

          {/* 3 Tiendas propias enlazadas + Recogida */}
          <div className="pt-10 border-t border-slate-200/80 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="max-w-2xl space-y-1.5">
                <h2 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.015em]">
                  Dónde entregar tu alfombra para reparar en Vigo ({TIENDAS_PROPIAS.length} tiendas propias)
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Sin importe mínimo en tiendas propias; recogida a domicilio sujeta a zona y condiciones del servicio.
                </p>
              </div>
              <a
                href="/puntos-mimos"
                onClick={(e) => onNavigate('/puntos-mimos', e)}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-[#0C65A1] hover:underline whitespace-nowrap shrink-0"
              >
                <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ver mapa y horarios completos</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {TIENDAS_PROPIAS.map((t) => {
                const href = STORE_DETAIL_HREFS[t.id] || '/puntos-mimos';
                return (
                  <a
                    key={t.id}
                    href={href}
                    onClick={(e) => onNavigate(href, e)}
                    className="group rounded-2xl border border-slate-200/80 hover:border-[#0C65A1] bg-[#FAF9F6] p-5 flex flex-col justify-between space-y-3 transition-colors"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-medium text-[#0C65A1]">
                          Tienda propia · {t.localidad}
                        </p>
                        <ArrowUpRight className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                      </div>
                      <h3 className="text-base font-semibold text-[#002147] group-hover:text-[#0C65A1] transition-colors">
                        {t.nombre_mostrado}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600">
                        {t.direccion} · {t.codigo_postal} {t.localidad}
                      </p>
                    </div>
                    <p className="text-xs text-slate-600 pt-2 border-t border-slate-200/70 tabular-nums">
                      {t.horario.resumen} · Tel. {t.telefonos_mostrados}
                    </p>
                  </a>
                );
              })}
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong className="font-semibold text-[#002147]">
                    Recogida a domicilio y puntos colaboradores:
                  </strong>{' '}
                  consulta recogida en casa con Mimo según cobertura y condiciones. Para entregar en los {PUNTOS_COLABORADORES.length} puntos colaboradores de comarca, confirma primero con Mimo que ese comercio admita el volumen de tu alfombra.
                </p>
              </div>
              <a
                href="/recogida-a-domicilio"
                onClick={(e) => onNavigate('/recogida-a-domicilio', e)}
                className="inline-flex items-center gap-1 min-h-[44px] text-xs sm:text-sm font-medium text-[#0C65A1] hover:underline whitespace-nowrap shrink-0"
              >
                <span>Ver recogida a domicilio</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. PREGUNTAS FRECUENTES (Columna única limpia, 100 % en el DOM para SEO) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10 space-y-1.5">
            <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
              Dudas habituales antes de reparar tu alfombra
            </p>
            <h2 className="font-editorial-display text-[1.7rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] text-balance">
              Preguntas frecuentes sobre reparación y restauración de alfombras en Vigo
            </h2>
          </div>

          <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
            {SERVICIO_REPARACION_ALFOMBRAS_DATA.preguntasFrecuentes.map((faq) => (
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

      {/* 7. ENLACES RELACIONADOS Y CIERRE (#FFFFFF, pb-28 móvil para evitar solapamiento con barra fija) */}
      <section className="pt-12 pb-28 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-6 sm:mb-8 space-y-1">
            <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]">
              ¿Necesitas también limpieza de la alfombra o cuidado del hogar?
            </h2>
            <p className="text-sm text-slate-600">
              Accede directamente al servicio específico que buscas en Tintorería Mimos:
            </p>
          </div>

          <div className="divide-y divide-slate-200/80 md:divide-y-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:gap-8 mb-10 sm:mb-12">
            {SERVICIO_REPARACION_ALFOMBRAS_DATA.enlacesRelacionados.map((rel) => (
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
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="/limpieza-alfombras-vigo"
                onClick={(e) => onNavigate('/limpieza-alfombras-vigo', e)}
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-[#0C65A1] hover:underline"
              >
                <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Ir a limpieza de alfombras</span>
              </a>
              <a
                href="/"
                onClick={(e) => onNavigate('/', e)}
                className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-slate-600 hover:text-[#002147] transition-colors"
              >
                <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Volver a portada</span>
              </a>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick(
                    SERVICIO_REPARACION_ALFOMBRAS_DATA.url,
                    'service_detail_footer',
                    { service_id: 'reparacion-alfombras' }
                  )
                }
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enviar fotos por WhatsApp</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() =>
                  trackPhoneClick(SERVICIO_REPARACION_ALFOMBRAS_DATA.url, 'service_detail')
                }
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap tabular-nums"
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
