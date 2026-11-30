import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  Home,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import heroSofasImg from '../assets/images/limpieza_sofas_domicilio_1794599721481.webp';
import heroSofasImg640 from '../assets/images/limpieza_sofas_domicilio_640w.webp';
import { SERVICIO_SOFAS_FAQS } from '../data/servicePagesData';
import {
  CONTACT_INFO,
  ZONAS_SERVICIO,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import {
  trackFormPrepared,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/analytics';
import { PageHeroLight } from './PageHeroLight';

interface SofaCleaningPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const COMARCA_LOCALIDADES = new Set([
  'Redondela',
  'Gondomar',
  'Ponteareas',
  'O Porriño',
  'Mos',
  'Nigrán',
]);

const POR_QUE_LIMPIAR_SOFA = [
  {
    id: 'ahorro-retapizado',
    titulo: 'Ahorro frente a retapizar o cambiar el sofá',
    descripcion:
      'Higienizar profesionalmente tu tapicería supone una pequeña fracción frente al coste de retapizar o comprar un sofá nuevo, conservando la estructura y las espumas originales y alargando su vida útil.',
  },
  {
    id: 'seguro-hogar',
    titulo: 'Apto para hogares con niños y mascotas',
    descripcion:
      'Aplicamos productos profesionales de pH equilibrado que se aclaran y extraen durante el servicio para no dejar residuos jabonosos pegajosos que atraigan nueva suciedad al sentarse.',
  },
  {
    id: 'sin-trucos-caseros',
    titulo: 'Evita cercos por remedios domésticos',
    descripcion:
      'Las espumas comerciales, la lejía, el amoníaco, el exceso de agua o el secador doméstico empapan el relleno, fijan pigmentos y agrandan los cercos. Trabajamos con extracción controlada según tejido.',
  },
];

const TAPICERIAS_ATENDIDAS = [
  {
    id: 'sofas-chaiselongue',
    kicker: 'Salón y estar',
    titulo: 'Sofás de 2, 3 o más plazas, chaiselongue y rinconeras',
    descripcion:
      'Tratamos asientos, respaldos, reposabrazos, cojines fijos o extraíbles y las uniones ocultas directamente en tu vivienda, sin desmontar estructuras pesadas.',
  },
  {
    id: 'sillones-butacas',
    kicker: 'Piezas individuales',
    titulo: 'Sillones, butacas y descalzadoras',
    descripcion:
      'Limpieza integral de frente, brazos, laterales y trasera tapizada para retirar roces de uso diario, polvo acumulado y manchas localizadas.',
  },
  {
    id: 'sillas-tapizadas',
    kicker: 'Viviendas y negocios',
    titulo: 'Sillas tapizadas de comedor, oficina y salas',
    descripcion:
      'Higienización adaptada a solo asiento o a asiento y respaldo completo, tanto para juegos de comedor en casa como para lotes de sillas en empresas y consultas.',
  },
  {
    id: 'cabeceros-bases',
    kicker: 'Dormitorio',
    titulo: 'Cabeceros tapizados, canapés y pufs',
    descripcion:
      'Limpieza controlada o de baja humedad en piezas fijas de dormitorio para atenuar roces de cabeza, polvo y condensación en canapés sin dañar la pared ni el bastidor.',
  },
  {
    id: 'colchones',
    kicker: 'Higienización sin empapar',
    titulo: 'Colchones (caras accesibles)',
    descripcion:
      'Aspirado profundo en seco, pretratamiento y extracción controlada de baja humedad frente a ácaros y cercos sin saturar la espuma viscoelástica ni usar vaporeta.',
  },
  {
    id: 'fundas-desenfundables',
    kicker: 'Lavado en planta de Vigo',
    titulo: 'Fundas desenfundables (si la etiqueta lo permite)',
    descripcion:
      'Que un cojín tenga cremallera suele ser para el tapizado de fábrica: revisamos primero la etiqueta y solo trasladamos a planta las fundas aptas sin riesgo de encogimiento.',
  },
];

const FASES_LIMPIEZA_SOFA = [
  {
    num: '01',
    titulo: 'Lectura de etiqueta y prueba de solidez',
    descripcion:
      'Comprobamos el código de limpieza del fabricante (W, S, WS o X), el tipo de fibra y realizamos una prueba discreta para confirmar la estabilidad del color.',
  },
  {
    num: '02',
    titulo: 'Retirada de cojines y aspirado en seco',
    descripcion:
      'Desmontamos los elementos móviles y aspiramos en profundidad costuras, pliegues y rincones para eliminar polvo, migas, ácaros superficiales y pelos antes de humedecer.',
  },
  {
    num: '03',
    titulo: 'Pretratamiento específico según mancha',
    descripcion:
      'Aplicamos formulaciones específicas adaptadas al tejido sobre roces de brazos, cabeceros y manchas concretas, sin lejías ni productos agresivos.',
  },
  {
    num: '04',
    titulo: 'Inyección-extracción o baja humedad controlada',
    descripcion:
      'Según admita agua o requiera cuidado en seco (código S), aplicamos boquilla tapicera de inyección-extracción o tratamiento de mínima humedad adaptado al tejido.',
  },
  {
    num: '05',
    titulo: 'Aclarado y extracción sin saturar el relleno',
    descripcion:
      'Succionamos al instante la suciedad suspendida y los restos de producto para dejar el tejido limpio evitando empapar la espuma interior.',
  },
  {
    num: '06',
    titulo: 'Peinado de fibras y secado natural al aire',
    descripcion:
      'Peinamos en una sola dirección terciopelos y microfibras, revisamos el acabado contigo y te damos pautas de ventilación para un secado natural uniforme al aire.',
  },
];

const CODIGOS_ETIQUETA = [
  {
    codigo: 'W',
    nombre: 'Limpieza con base agua (Water)',
    regla: 'Admite soluciones limpiadoras acuosas aplicadas con inyección-extracción controlada sin empapar el relleno interior.',
  },
  {
    codigo: 'S',
    nombre: 'Solo limpieza en seco (Solvent)',
    regla: 'No admite agua: el lavado acuoso puede encoger la fibra o marcar cercos. Requiere disolventes o métodos específicos de mínima humedad.',
  },
  {
    codigo: 'WS',
    nombre: 'Mixto (Agua o disolvente)',
    regla: 'Compatible tanto con limpieza controlada al agua como con tratamiento en seco tras revisar la estabilidad del tinte en zona oculta.',
  },
  {
    codigo: 'X',
    nombre: 'Solo aspirado suave en seco',
    regla: 'Tejido sumamente sensible que rechaza tanto agua como disolventes; únicamente permite aspiración y cepillado suave en seco.',
  },
];

const MATERIALES_TAPICERIA = [
  {
    material: 'Telas antimanchas (Aquaclean frente a teflón/PFC)',
    cuidado:
      'Aquaclean integra hidrofilia en el hilo sin PFC y exige limpieza suave de base agua y pH neutro. Evita siempre lejía, amoníaco, alcohol, secadora y plancha para no degradar la protección ni abrir la barrera en recubrimientos superficiales.',
  },
  {
    material: 'Poliéster y microfibras',
    cuidado:
      'Alta resistencia y secado ágil con comportamiento oleofílico (repelen agua pero atrapan aceites y grasas corporales). Suelen admitir extracción controlada W/WS y peinado en un único sentido.',
  },
  {
    material: 'Lino, algodón y lana',
    cuidado:
      'Fibras celulósicas con lignina natural: encogen al mojarse y sufren pardeamiento amarillento si se saturan o reciben álcalis como amoníaco. Exigen mínima humedad (o código S en lino) y secado ágil.',
  },
  {
    material: 'Terciopelo, chenilla y bouclé',
    cuidado:
      'Pelo sensible a la fricción y la humedad lenta: nunca frotar en círculos ni usar calor o cepillos duros. Se aspira siguiendo el pelo, se extrae con mínima humedad y se peina al finalizar.',
  },
  {
    material: 'Viscosa y rayón',
    cuidado:
      'Celulosa regenerada que pierde resistencia al mojarse y puede hincharse o rasgarse de forma irreversible en limpieza húmeda convencional. Evaluamos mínima humedad o método en seco según etiqueta.',
  },
  {
    material: 'Piel natural y polipiel',
    cuidado:
      'No admiten inyección-extracción acuosa ni amoníaco o toallitas. Valoración obligatoria por foto para indicar viabilidad o limpieza específica.',
  },
];

const CHECKLIST_FOTOS_SOFA = [
  'Una fotografía frontal completa donde se vean todas las plazas o el módulo chaiselongue.',
  'Fotografías de cerca de las manchas, roces en brazos o zonas más desgastadas.',
  'Foto del tejido de cerca y, si la conserva bajo el asiento, de la etiqueta (W, S, WS o X).',
  'Número exacto de plazas, módulos o sillas (y si quieres incluir cojines o trasera).',
  'Origen y antigüedad aproximada de la mancha (y si aplicaste algún producto casero antes).',
  'Tu municipio y barrio o código postal para confirmar cobertura, ruta e importe mínimo aplicable.',
];

const ENLACES_RELACIONADOS = [
  {
    titulo: 'Limpieza y arreglo de alfombras',
    href: '/limpieza-alfombras-vigo',
    descripcion:
      'Lavado en taller y reparación de flecos, ribetes y bordes con recogida a domicilio en Vigo.',
  },
  {
    titulo: 'Pieles, cuero, ante y nobuk',
    href: '/limpieza-pieles-cuero-vigo',
    descripcion:
      'Limpieza técnica y cuidado especializado para prendas y piezas de piel natural en nuestras tiendas.',
  },
  {
    titulo: 'Textiles del hogar (fundas y cortinas)',
    href: '/textiles-hogar-vigo',
    descripcion:
      'Lavado profesional en planta de fundas desenfundables, edredones, mantas, cortinas y estores.',
  },
  {
    titulo: 'Limpieza de casas particulares',
    href: '/limpieza-casas-vigo',
    descripcion:
      'Mantenimiento periódico o puesta a punto de viviendas en Vigo combinable con sofás y colchones.',
  },
];

type PieceCategory =
  | 'Sofá'
  | 'Chaiselongue / Rinconera'
  | 'Colchón'
  | 'Sillas tapizadas'
  | 'Sillón / Cabecero'
  | 'Fundas / Varias piezas';

export const SofaCleaningPage: React.FC<SofaCleaningPageProps> = ({
  onNavigate,
}) => {
  // Pestañas móviles de DOM único
  const [mobileScopeTab, setMobileScopeTab] = useState<'piezas' | 'colchones' | 'ventajas'>(
    'piezas'
  );
  const [mobileTechTab, setMobileTechTab] = useState<'pasos' | 'codigos' | 'tejidos'>(
    'pasos'
  );

  // Estado del configurador táctil
  const [piezaPrincipal, setPiezaPrincipal] = useState<PieceCategory>('Sofá');
  const [plazasSofa, setPlazasSofa] = useState('3 plazas');
  const [incluirTraseraCojines, setIncluirTraseraCojines] = useState(false);
  const [medidaColchon, setMedidaColchon] = useState('150 cm (matrimonio)');
  const [carasColchon, setCarasColchon] = useState<'1 cara accesible' | 'Ambas caras accesibles'>(
    '1 cara accesible'
  );
  const [cantidadSillas, setCantidadSillas] = useState('6 sillas');
  const [zonaSillas, setZonaSillas] = useState<'Solo asiento' | 'Asiento y respaldo'>(
    'Asiento y respaldo'
  );
  const [tapiceria, setTapiceria] = useState('No estoy seguro / Prefiero enviar foto');
  const [codigoEtiqueta, setCodigoEtiqueta] = useState<'' | 'W' | 'S' | 'WS' | 'X'>('');
  const [motivo, setMotivo] = useState('Limpieza general e higienización');
  const [localidad, setLocalidad] = useState('Vigo');
  const [observaciones, setObservaciones] = useState('');
  const [copied, setCopied] = useState(false);

  const detallePieza = useMemo(() => {
    if (piezaPrincipal === 'Sofá' || piezaPrincipal === 'Chaiselongue / Rinconera') {
      const extra = incluirTraseraCojines ? ' (incluyendo cojines/trasera)' : '';
      return `${piezaPrincipal} · ${plazasSofa}${extra}`;
    }
    if (piezaPrincipal === 'Colchón') {
      return `Colchón · ${medidaColchon} · ${carasColchon}`;
    }
    if (piezaPrincipal === 'Sillas tapizadas') {
      return `Lote de sillas tapizadas · ${cantidadSillas} (${zonaSillas})`;
    }
    return piezaPrincipal;
  }, [
    piezaPrincipal,
    plazasSofa,
    incluirTraseraCojines,
    medidaColchon,
    carasColchon,
    cantidadSillas,
    zonaSillas,
  ]);

  const buildSofaWhatsAppMessage = () => {
    const lines = [
      'Hola, Mimo. Quiero solicitar presupuesto para limpiar tapicería a domicilio.',
      `Piezas / detalle: ${detallePieza}`,
      `Tapicería / etiqueta: ${tapiceria}${codigoEtiqueta ? ` (Etiqueta ${codigoEtiqueta})` : ''}`,
      `Motivo principal: ${motivo}`,
      `Localidad: ${localidad}`,
    ];
    if (observaciones.trim()) {
      lines.push(`Manchas o productos previos: ${observaciones.trim()}`);
    }
    lines.push(
      'En cuanto abramos el chat te envío foto frontal completa, fotos de cerca de manchas/tejido y la etiqueta (W, S, WS o X) si la conserva.'
    );
    return lines.join('\n');
  };

  const whatsappUrl = buildMimoWhatsAppUrl(buildSofaWhatsAppMessage());

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSofaWhatsAppMessage());
      setCopied(true);
      trackFormPrepared('/limpieza-sofas-vigo', 'quote_limpieza');
      setTimeout(() => setCopied(false), 3000);
    } catch {
      // ignore clipboard errors
    }
  };

  const applyCodeToQuote = (code: 'W' | 'S' | 'WS' | 'X') => {
    setCodigoEtiqueta(code);
    if (code === 'S' || code === 'X') {
      setTapiceria('Etiqueta S o X (solo en seco / aspirado)');
    } else {
      setTapiceria('Tela / Microfibra / Antimanchas (Aquaclean)');
    }
    scrollToSection('presupuestar-sofa');
  };

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const isComarca =
    COMARCA_LOCALIDADES.has(localidad) ||
    localidad === 'Otra localidad del área de Vigo';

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
          { label: 'Limpieza profesional', href: '/limpieza-profesional-vigo' },
          { label: 'Limpieza de sofás en Vigo' },
        ]}
        onNavigate={onNavigate}
        kicker="100 % a domicilio en Vigo · Sin mover muebles · Presupuesto por foto"
        title="Limpieza de sofás, tapicerías y colchones a domicilio en Vigo"
        mobileDescription="Limpiamos tu sofá, chaiselongue, sillas o colchón en casa por inyección-extracción controlada, sin traslados y con secado natural al aire."
        description="Higienizamos tu sofá, chaiselongue, sillones, sillas, cabecero o colchón directamente en tu vivienda o negocio mediante inyección-extracción controlada, sin traslados ni desmontajes y con secado natural al aire."
        note="Cada presupuesto se adapta al tamaño del sofá, el tipo de tejido (código de etiqueta), las manchas previas y tu zona, sujeto a un importe mínimo de visita a consultar con Mimo por WhatsApp."
        mobileNoteLabel="Mínimo de visita y zonas"
        mobileNoteHideLabel="Ocultar nota de visita"
        whatsappHref={whatsappUrl}
        whatsappLabel="Pedir presupuesto por WhatsApp"
        onWhatsAppClick={() =>
          trackWhatsAppClick('/limpieza-sofas-vigo', 'service_detail', {
            service_id: 'limpieza-sofas',
          })
        }
        secondaryAction={{
          label: 'Preparar fotos y piezas',
          href: '#presupuestar-sofa',
          icon: <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />,
          isInternalRoute: false,
        }}
        image={{
          src: heroSofasImg,
          srcSet: `${heroSofasImg640} 640w, ${heroSofasImg} 1024w`,
          sizes: '(max-width: 1023px) 100vw, 42vw',
          alt: 'Limpieza profesional de sofá tapizado a domicilio mediante inyección-extracción en Vigo',
          caption:
            'Extracción controlada en el propio domicilio para retirar suciedad, polvo y manchas sin empapar el relleno interior.',
          fallbackTitle: 'Limpieza de sofás y tapicerías a domicilio en Vigo',
          fallbackSubtitle: 'Sistema profesional de inyección-extracción in situ',
        }}
        extraContent={
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-0.5 text-xs font-medium text-slate-600">
            <button
              type="button"
              onClick={() => {
                setMobileTechTab('codigos');
                scrollToSection('guia-etiquetas');
              }}
              className="inline-flex items-center min-h-[44px] hover:text-[#0C65A1] underline-offset-4 hover:underline transition-colors cursor-pointer"
            >
              Etiquetas W / S / WS / X ↓
            </button>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <a
              href="/limpieza-alfombras-vigo"
              onClick={(e) => onNavigate('/limpieza-alfombras-vigo', e)}
              className="inline-flex items-center gap-1 min-h-[44px] hover:text-[#0C65A1] underline-offset-4 hover:underline transition-colors"
            >
              <span>Limpieza de alfombras en Vigo</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        }
      />

      {/* 2. PIEZAS ATENDIDAS, COLCHONES EN VIGO Y VENTAJAS (#FAF9F6 · DOM ÚNICO) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
              Alcance residencial, colchones y espacios profesionales
            </p>
            <h2 className="font-editorial-display text-[1.75rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] leading-[1.2] text-balance">
              Qué piezas tapizadas tratamos in situ (y qué partes limpiamos)
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
              Trabajamos exclusivamente mobiliario tapizado de viviendas, apartamentos turísticos y negocios en Vigo y comarca (no realizamos tapicería de vehículos).
            </p>
          </div>

          {/* Pestañas móviles táctiles (min-h-[44px]) para comprimir scroll sin ocultar DOM */}
          <div
            className="grid grid-cols-3 gap-1.5 rounded-full bg-white p-1 border border-slate-200/80 md:hidden"
            role="tablist"
            aria-label="Secciones de alcance del servicio"
          >
            {[
              { id: 'piezas' as const, label: 'Piezas (6)' },
              { id: 'colchones' as const, label: 'Colchones' },
              { id: 'ventajas' as const, label: 'Por qué limpiar' },
            ].map((tab) => {
              const active = mobileScopeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileScopeTab(tab.id)}
                  className={`min-h-[44px] rounded-full px-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#002147] text-white'
                      : 'text-slate-600 hover:text-[#002147]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Subbloque A: 6 tipos de tapicería */}
          <div className={mobileScopeTab === 'piezas' ? 'block' : 'hidden md:block'}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {TAPICERIAS_ATENDIDAS.map((item) => (
                <article
                  key={item.id}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1.5">
                    <p className="text-[11px] uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
                      {item.kicker}
                    </p>
                    <h3 className="text-base sm:text-lg font-semibold text-[#002147] leading-snug">
                      {item.titulo}
                    </h3>
                    <p className="text-sm text-slate-600 leading-[1.65]">
                      {item.descripcion}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Subbloque B: Colchones y B2B */}
          <div
            className={`space-y-5 ${
              mobileScopeTab === 'colchones' ? 'block' : 'hidden md:block'
            }`}
          >
            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-8 space-y-3">
                <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
                  Higienización de colchones a domicilio en Vigo
                </p>
                <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.01em] text-balance">
                  Limpieza de colchones frente a humedad, ácaros y cercos sin empapar el núcleo
                </h3>
                <p className="text-sm text-slate-600 leading-[1.7]">
                  Con la humedad atlántica de Vigo (<span className="font-mono tabular-nums">77 %</span> anual y <span className="font-mono tabular-nums">80–85 %</span> entre octubre y enero), los colchones y canapés retienen sudoración nocturna, polvo fino y ácaros (<em>Dermatophagoides</em>) en las capas del acolchado. Aplicamos aspirado profundo en seco, pretratamiento puntual y extracción controlada de baja humedad en caras accesibles sin saturar la espuma ni usar vaporeta (que reblandece la viscoelástica, coagula sangre/orina y dispara el riesgo de moho si supera las <span className="font-mono tabular-nums">48 h</span> húmedo).
                </p>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  <strong className="font-semibold text-[#002147]">Para valorar tu colchón por WhatsApp:</strong> indica la medida (<span className="font-mono tabular-nums">90, 135, 150 o 180 cm</span>), si quieres tratar una o ambas caras accesibles, si aplicaste lejía o bicarbonato previo y adjunta foto general y de cerca de cualquier cerco o mancha.
                </p>
              </div>

              <div className="lg:col-span-4 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setPiezaPrincipal('Colchón');
                    trackFormPrepared('/limpieza-sofas-vigo', 'quote_colchon');
                    scrollToSection('presupuestar-sofa');
                  }}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Pedir valoración de colchón</span>
                </button>
                <a
                  href="/blog/humedad-acaros-colchones-sofas-vigo"
                  onClick={(e) =>
                    onNavigate('/blog/humedad-acaros-colchones-sofas-vigo', e)
                  }
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-xs sm:text-sm px-4 py-2.5 rounded-full transition-colors text-center"
                >
                  <span>Guía de humedad y ácaros en Vigo</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-[#0F76BB]/20 bg-[#F4F9FE] p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <div className="flex items-center gap-2 text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
                  <Building2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Empresas, clínicas, oficinas y alojamientos turísticos</span>
                </div>
                <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                  Limpieza de sofás y lotes de sillería para negocios en Vigo
                </h3>
                <p className="text-sm text-slate-600 leading-[1.65]">
                  Coordinamos visitas para poner a punto sofás de viviendas vacacionales entre reservas, sillones de salas de espera en clínicas y lotes de sillas tapizadas en oficinas o restaurantes.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-2.5 shrink-0">
                <a
                  href="/limpieza-apartamentos-turisticos-vigo"
                  onClick={(e) =>
                    onNavigate('/limpieza-apartamentos-turisticos-vigo', e)
                  }
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-[#002147] hover:bg-[#0C65A1] text-white font-medium text-xs sm:text-sm px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Alojamientos turísticos</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
                <a
                  href="/limpieza-profesional-vigo"
                  onClick={(e) => onNavigate('/limpieza-profesional-vigo', e)}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-xs sm:text-sm px-5 py-2.5 rounded-full transition-colors whitespace-nowrap"
                >
                  <span>Oficinas y locales</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Subbloque C: Por qué limpiar frente a retapizar */}
          <div className={mobileScopeTab === 'ventajas' ? 'block' : 'hidden md:block'}>
            <div className="pt-2 md:pt-4 border-t border-slate-200/80">
              <div className="mb-6">
                <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1] mb-1">
                  Valor frente a retapizar o usar trucos domésticos
                </p>
                <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] text-balance">
                  Recupera la higiene y el aspecto de tu sofá sin gastar en un tapizado completo
                </h3>
              </div>

              <div className="divide-y divide-slate-200/80 md:divide-y-0 md:grid md:grid-cols-3 md:gap-8">
                {POR_QUE_LIMPIAR_SOFA.map((item) => (
                  <article
                    key={item.id}
                    className="py-4 first:pt-0 last:pb-0 md:py-0 md:pt-5 md:border-t md:border-slate-200/80 space-y-2"
                  >
                    <h4 className="text-base font-semibold text-[#002147] flex items-start gap-2">
                      <ShieldCheck
                        className="w-4 h-4 text-[#0C65A1] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{item.titulo}</span>
                    </h4>
                    <p className="text-sm text-slate-600 leading-[1.65]">
                      {item.descripcion}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROTOCOLO TÉCNICO, ETIQUETAS W/S/WS/X Y TEJIDOS (Blanco · DOM ÚNICO) */}
      <section
        id="guia-etiquetas"
        className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 sm:space-y-12">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
              Protocolo técnico controlado · Sin vapor ni secado forzado
            </p>
            <h2 className="font-editorial-display text-[1.75rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] leading-[1.2] text-balance">
              Cómo limpiamos tu sofá en 6 pasos y guía de códigos (W, S, WS, X)
            </h2>
          </div>

          {/* Pestañas móviles táctiles (min-h-[44px]) */}
          <div
            className="grid grid-cols-3 gap-1.5 rounded-full bg-[#FAF9F6] p-1 border border-slate-200/80 md:hidden"
            role="tablist"
            aria-label="Proceso técnico, etiquetas y tejidos"
          >
            {[
              { id: 'pasos' as const, label: '6 pasos' },
              { id: 'codigos' as const, label: 'Etiquetas W/S' },
              { id: 'tejidos' as const, label: 'Tejidos (6)' },
            ].map((tab) => {
              const active = mobileTechTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setMobileTechTab(tab.id)}
                  className={`min-h-[44px] rounded-full px-2 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#002147] text-white'
                      : 'text-slate-600 hover:text-[#002147]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Subbloque A: 6 pasos del protocolo */}
          <div className={mobileTechTab === 'pasos' ? 'block' : 'hidden md:block'}>
            <ol className="divide-y divide-slate-200/80 md:divide-y-0 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-x-8 md:gap-y-10">
              {FASES_LIMPIEZA_SOFA.map((fase) => (
                <li
                  key={fase.num}
                  className="py-5 first:pt-0 last:pb-0 md:py-0 md:pt-5 md:border-t md:border-slate-200/80 flex items-start gap-4 md:block"
                >
                  <span className="font-editorial-display text-3xl sm:text-4xl font-medium text-[#0C65A1]/85 leading-none shrink-0 tabular-nums md:block md:mb-3">
                    {fase.num}
                  </span>
                  <div>
                    <h3 className="text-base sm:text-lg font-semibold text-[#002147] mb-1.5">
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

          {/* Subbloque B: Guía de códigos W, S, WS, X */}
          <div
            className={`pt-2 md:pt-6 md:border-t md:border-slate-200/80 space-y-5 ${
              mobileTechTab === 'codigos' ? 'block' : 'hidden md:block'
            }`}
          >
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
                Cómo interpretar la etiqueta bajo los cojines
              </p>
              <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] text-balance">
                Códigos universales de limpieza en tapicería (W, S, WS, X)
              </h3>
              <p className="text-sm text-slate-600 leading-[1.65]">
                Antes de aplicar cualquier producto en casa, busca la etiqueta cosida bajo el asiento o en el interior de las fundas. Si puedes fotografiarla y enviarla a Mimo, ajustamos el método desde el primer mensaje.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {CODIGOS_ETIQUETA.map((c) => {
                const selected = codigoEtiqueta === c.codigo;
                return (
                  <article
                    key={c.codigo}
                    className={`rounded-2xl border p-5 flex flex-col justify-between gap-3 transition-colors ${
                      selected
                        ? 'border-[#0C65A1] bg-[#F4F9FE]'
                        : 'border-slate-200/80 bg-[#FAF9F6]'
                    }`}
                  >
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#0C65A1] uppercase tracking-wider mb-1">
                        Código {c.codigo}
                      </p>
                      <h4 className="text-base font-semibold text-[#002147] mb-1.5">
                        {c.nombre}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-[1.6]">
                        {c.regla}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        applyCodeToQuote(c.codigo as 'W' | 'S' | 'WS' | 'X')
                      }
                      className="inline-flex items-center justify-between gap-2 min-h-[44px] px-3.5 py-2 rounded-full border border-slate-200 bg-white hover:border-[#0C65A1] text-xs font-medium text-[#002147] cursor-pointer transition-colors"
                    >
                      <span>Tengo etiqueta {c.codigo}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#0C65A1] shrink-0" aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Subbloque C: Comportamiento según tejido (6 tejidos) */}
          <div
            className={`pt-2 md:pt-6 md:border-t md:border-slate-200/80 space-y-5 ${
              mobileTechTab === 'tejidos' ? 'block' : 'hidden md:block'
            }`}
          >
            <div className="max-w-2xl space-y-1.5">
              <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
                Criterio textil según composición
              </p>
              <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]">
                Comportamiento según el tipo de tejido
              </h3>
            </div>

            <ul className="divide-y divide-slate-200/80 md:divide-y-0 md:grid md:grid-cols-2 md:gap-x-10 md:gap-y-6">
              {MATERIALES_TAPICERIA.map((m) => (
                <li
                  key={m.material}
                  className="py-4 first:pt-0 last:pb-0 md:py-0 md:pt-4 md:border-t md:border-slate-200/80"
                >
                  <p className="text-sm sm:text-base font-semibold text-[#002147]">
                    {m.material}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-[1.65] mt-1">
                    {m.cuidado}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. CONDICIONES DE VISITA Y TRANSPARENCIA SOBRE MANCHAS (#FAF9F6) */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
            <div className="lg:col-span-6 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-[#0C65A1]">
                <Home className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]">
                  Qué tener en cuenta el día de la visita
                </h2>
              </div>
              <ul className="space-y-3 text-sm text-slate-600 leading-[1.65]">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#0C65A1] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>
                    Necesitamos una toma de corriente doméstica, un punto de agua en la vivienda y un pequeño margen libre alrededor del sofá para trabajar con comodidad.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#0C65A1] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>
                    Agradecemos la presencia de una persona responsable al inicio y al final para revisar contigo las zonas prioritarias y repasar las indicaciones finales.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="w-4 h-4 text-[#0C65A1] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-semibold text-[#002147]">Secado natural al aire:</strong> no usamos secadores de aire caliente ni ventiladores industriales; el tejido seca al aire (referencia de <span className="font-mono tabular-nums">8–12 horas</span> con ventilación cruzada continua, variando según grosor de espuma, tejido y humedad ambiental de Vigo) antes de volver a sentarse o vestir la cama.
                  </span>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-6 rounded-2xl border border-amber-300/70 bg-[#FFFDF7] p-5 sm:p-7 space-y-4">
              <div className="flex items-center gap-2.5 text-amber-700">
                <AlertTriangle className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]">
                  Franqueza técnica sobre manchas difíciles
                </h2>
              </div>
              <p className="text-sm text-slate-600 leading-[1.65]">
                Nunca prometemos eliminar el 100 % de cualquier mancha. Valoramos tus fotografías antes de desplazarnos para indicarte con honestidad qué mejora cabe esperar en cada caso:
              </p>
              <ul className="space-y-3 text-sm text-slate-700 leading-[1.65]">
                <li className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="w-4 h-4 text-amber-700 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>
                    Manchas muy antiguas, tintas penetradas, transferencia vaquera o cercos alterados previamente con lejía, amoníaco, bicarbonato con vinagre o vaporeta (que fijan proteínas y provocan pardeamiento celulósico) pueden dejar marca permanente.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <AlertTriangle
                    className="w-4 h-4 text-amber-700 shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>
                    En derrames orgánicos que ya han calado en la espuma interior, la limpieza de la tela atenúa la mancha superficial, aunque el resultado depende de hasta dónde haya penetrado el líquido.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRESUPUESTADOR TÁCTIL CON MIMO + OSITO SOFÁS (#F4F9FE) */}
      <section
        id="presupuestar-sofa"
        className="py-14 sm:py-20 bg-[#F4F9FE] text-[#002147] border-b border-slate-200/70"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-left sm:text-center max-w-xl mx-auto mb-8">
            <div className="inline-flex items-center gap-3 mb-2">
              <img
                src="/images/ositos/osito-sofas.webp"
                alt=""
                aria-hidden="true"
                width={52}
                height={52}
                loading="lazy"
                decoding="async"
                className="w-13 h-13 object-contain mix-blend-multiply shrink-0"
              />
              <span className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1]">
                WhatsApp directo · {CONTACT_INFO.whatsappNumber}
              </span>
            </div>
            <h2 className="font-editorial-display text-[1.85rem] sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.015em] mb-3 text-balance">
              Presupuestar mi sofá o colchón con Mimo
            </h2>
            <p className="sm:hidden text-sm text-slate-600 leading-[1.65]">
              Elige pieza, tejido y zona en 3 toques para abrir WhatsApp con todo listo; dentro del chat podrás enviar tus fotos.
            </p>
            <p className="hidden sm:block text-base text-slate-600 leading-[1.7]">
              Prepara aquí los detalles de tu tapicería para abrir el chat con{' '}
              <strong className="font-medium text-[#002147]">Mimo</strong> y envíanos las fotos dentro de WhatsApp para darte presupuesto ajustado y disponibilidad.
            </p>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200/80 text-slate-900 p-5 sm:p-8 shadow-[0_6px_30px_-14px_rgba(0,33,71,0.08)] space-y-6">
            {/* Paso 1: Pieza principal (1 toque) */}
            <div className="space-y-2.5">
              <p className="text-xs font-semibold text-slate-700">
                1. ¿Qué pieza quieres limpiar a domicilio?
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {(
                  [
                    'Sofá',
                    'Chaiselongue / Rinconera',
                    'Colchón',
                    'Sillas tapizadas',
                    'Sillón / Cabecero',
                    'Fundas / Varias piezas',
                  ] as const
                ).map((pieza) => {
                  const active = piezaPrincipal === pieza;
                  return (
                    <button
                      key={pieza}
                      type="button"
                      onClick={() => setPiezaPrincipal(pieza)}
                      aria-pressed={active}
                      className={`min-h-[44px] px-3 py-2 rounded-full text-xs sm:text-sm font-medium border transition-colors cursor-pointer text-center leading-snug ${
                        active
                          ? 'bg-[#002147] border-[#002147] text-white'
                          : 'bg-[#FAF9F6] border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                      }`}
                    >
                      {pieza}
                    </button>
                  );
                })}
              </div>

              {/* Sub-configuración adaptativa según pieza */}
              {(piezaPrincipal === 'Sofá' ||
                piezaPrincipal === 'Chaiselongue / Rinconera') && (
                <div className="rounded-xl bg-[#FAF9F6] border border-slate-200/80 p-4 space-y-3 mt-2">
                  <p className="text-xs font-medium text-slate-700">
                    Tamaño aproximado del {piezaPrincipal.toLowerCase()}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {['2 plazas', '3 plazas', '4 plazas / L', '5+ plazas / XL'].map(
                      (plaza) => {
                        const active = plazasSofa === plaza;
                        return (
                          <button
                            key={plaza}
                            type="button"
                            onClick={() => setPlazasSofa(plaza)}
                            aria-pressed={active}
                            className={`min-h-[44px] px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#0C65A1] border-[#0C65A1] text-white'
                                : 'bg-white border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                            }`}
                          >
                            {plaza}
                          </button>
                        );
                      }
                    )}
                  </div>
                  <label className="inline-flex items-center gap-2 min-h-[44px] text-xs text-slate-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={incluirTraseraCojines}
                      onChange={(e) => setIncluirTraseraCojines(e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-[#0C65A1] focus:ring-[#0C65A1]"
                    />
                    <span>Incluir trasera tapizada o cojines decorativos</span>
                  </label>
                </div>
              )}

              {piezaPrincipal === 'Colchón' && (
                <div className="rounded-xl bg-[#FAF9F6] border border-slate-200/80 p-4 space-y-3 mt-2">
                  <p className="text-xs font-medium text-slate-700">
                    Medida y caras accesibles del colchón
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      '90 cm (individual)',
                      '135 cm (doble)',
                      '150 cm (matrimonio)',
                      '180 cm (king)',
                    ].map((med) => {
                      const active = medidaColchon === med;
                      return (
                        <button
                          key={med}
                          type="button"
                          onClick={() => setMedidaColchon(med)}
                          aria-pressed={active}
                          className={`min-h-[44px] px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0C65A1] border-[#0C65A1] text-white'
                              : 'bg-white border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                          }`}
                        >
                          {med}
                        </button>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(['1 cara accesible', 'Ambas caras accesibles'] as const).map(
                      (cara) => {
                        const active = carasColchon === cara;
                        return (
                          <button
                            key={cara}
                            type="button"
                            onClick={() => setCarasColchon(cara)}
                            aria-pressed={active}
                            className={`min-h-[44px] px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                              active
                                ? 'bg-[#002147] border-[#002147] text-white'
                                : 'bg-white border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                            }`}
                          >
                            {cara}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>
              )}

              {piezaPrincipal === 'Sillas tapizadas' && (
                <div className="rounded-xl bg-[#FAF9F6] border border-slate-200/80 p-4 space-y-3 mt-2">
                  <p className="text-xs font-medium text-slate-700">
                    Número de sillas y parte tapizada
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {['2–4 sillas', '6 sillas', '8+ sillas / lote'].map((num) => {
                      const active = cantidadSillas === num;
                      return (
                        <button
                          key={num}
                          type="button"
                          onClick={() => setCantidadSillas(num)}
                          aria-pressed={active}
                          className={`min-h-[44px] px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#0C65A1] border-[#0C65A1] text-white'
                              : 'bg-white border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                          }`}
                        >
                          {num}
                        </button>
                      );
                    })}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(['Solo asiento', 'Asiento y respaldo'] as const).map((zona) => {
                      const active = zonaSillas === zona;
                      return (
                        <button
                          key={zona}
                          type="button"
                          onClick={() => setZonaSillas(zona)}
                          aria-pressed={active}
                          className={`min-h-[44px] px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#002147] border-[#002147] text-white'
                              : 'bg-white border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                          }`}
                        >
                          {zona}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {piezaPrincipal === 'Fundas / Varias piezas' && (
                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  Las fundas desenfundables con etiqueta <strong className="font-semibold text-[#002147]">W o P</strong> pueden lavarse en nuestra planta de Vigo (<a href="/textiles-hogar-vigo" onClick={(e) => onNavigate('/textiles-hogar-vigo', e)} className="text-[#0C65A1] font-medium hover:underline">ver Textiles del hogar</a>); la tapicería fija se higieniza en tu casa.
                </p>
              )}
            </div>

            {/* Paso 2: Tapicería o etiqueta (1 toque) */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-slate-700">
                  2. Tapicería o código de etiqueta (si se conoce)
                </p>
                {codigoEtiqueta && (
                  <button
                    type="button"
                    onClick={() => setCodigoEtiqueta('')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0C65A1] hover:underline cursor-pointer"
                  >
                    <span>Etiqueta {codigoEtiqueta} marcada · Quitar</span>
                  </button>
                )}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {[
                  {
                    value: 'No estoy seguro / Prefiero enviar foto',
                    label: 'No lo sé / envío foto',
                  },
                  {
                    value: 'Tela / Microfibra / Antimanchas (Aquaclean)',
                    label: 'Antimanchas / microfibra',
                  },
                  {
                    value: 'Terciopelo, chenilla o bouclé',
                    label: 'Terciopelo / chenilla',
                  },
                  {
                    value: 'Lino, algodón, viscosa o lana',
                    label: 'Lino / algodón / lana',
                  },
                  {
                    value: 'Etiqueta S o X (solo en seco / aspirado)',
                    label: 'Etiqueta S o X',
                  },
                  {
                    value: 'Piel o polipiel (consultar viabilidad)',
                    label: 'Piel o polipiel',
                  },
                ].map((opt) => {
                  const active = tapiceria === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => {
                        setTapiceria(opt.value);
                        if (opt.value !== 'Etiqueta S o X (solo en seco / aspirado)' && (codigoEtiqueta === 'S' || codigoEtiqueta === 'X')) {
                          setCodigoEtiqueta('');
                        }
                      }}
                      aria-pressed={active}
                      className={`min-h-[44px] px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer text-center leading-snug ${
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
            </div>

            {/* Paso 3: Motivo y Localidad */}
            <div className="space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-700">
                  3. Motivo principal
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {[
                    {
                      value: 'Limpieza general e higienización',
                      label: 'Limpieza general',
                    },
                    {
                      value: 'Manchas concretas (bebida, comida, grasa...)',
                      label: 'Manchas concretas',
                    },
                    {
                      value: 'Olores, polvo, ácaros o mascotas',
                      label: 'Olores / mascotas',
                    },
                    {
                      value: 'Apartamento turístico, oficina o local',
                      label: 'Negocio / turístico',
                    },
                  ].map((mot) => {
                    const active = motivo === mot.value;
                    return (
                      <button
                        key={mot.value}
                        type="button"
                        onClick={() => setMotivo(mot.value)}
                        aria-pressed={active}
                        className={`min-h-[44px] px-3 py-2 rounded-full text-xs font-medium border transition-colors cursor-pointer text-center leading-snug ${
                          active
                            ? 'bg-[#002147] border-[#002147] text-white'
                            : 'bg-[#FAF9F6] border-slate-200 text-[#002147] hover:border-[#0C65A1]'
                        }`}
                      >
                        {mot.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="sofa-localidad"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    4. Localidad
                  </label>
                  <select
                    id="sofa-localidad"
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
                      Otra localidad del área de Vigo
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="sofa-obs"
                    className="block text-xs font-semibold text-slate-700 mb-1.5"
                  >
                    5. Barrio, manchas o producto previo (opcional)
                  </label>
                  <input
                    id="sofa-obs"
                    type="text"
                    value={observaciones}
                    onChange={(e) => setObservaciones(e.target.value)}
                    placeholder="Ej.: Coia, mancha de café sin tratar."
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-200 bg-[#FAF9F6] text-base sm:text-sm text-[#002147] placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  />
                </div>
              </div>

              {isComarca && (
                <p className="text-xs text-slate-600 leading-relaxed">
                  En {localidad}, el desplazamiento a domicilio está sujeto a ruta e importe mínimo de visita; Mimo te lo confirma directamente con tus fotos por WhatsApp.
                </p>
              )}
            </div>

            {/* Checklist compacto de fotos (siempre visible también en móvil) */}
            <div className="rounded-xl bg-[#FAF9F6] border border-slate-200/80 p-4 sm:p-5">
              <div className="flex items-center gap-2 text-[#002147]">
                <Camera className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                <h3 className="text-xs sm:text-sm font-semibold">
                  Qué fotos y datos incluir al abrir el chat con Mimo
                </h3>
              </div>

              <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-600 leading-relaxed">
                {CHECKLIST_FOTOS_SOFA.map((paso, idx) => (
                  <li key={paso} className="flex items-start gap-2">
                    <span className="font-mono font-semibold text-[#0C65A1] shrink-0 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{paso}</span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Acciones principales */}
            <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackFormPrepared('/limpieza-sofas-vigo', 'quote_limpieza');
                  trackWhatsAppClick('/limpieza-sofas-vigo', 'service_detail_builder', {
                    service_id: 'limpieza-sofas',
                  });
                }}
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2.5 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm sm:text-base py-3 px-6 rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Enviar consulta y fotos por WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="min-h-[48px] inline-flex items-center justify-center gap-1.5 border border-slate-300 bg-white hover:border-[#002147] px-5 py-3 rounded-full text-xs font-medium text-[#002147] cursor-pointer transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#13733B]" aria-hidden="true" />
                    <span>Texto copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Copiar texto</span>
                  </>
                )}
              </button>
            </div>

            {/* Primera capa informativa RGPD / Privacidad */}
            <p className="text-[11px] text-slate-600 leading-relaxed pt-3 border-t border-slate-200/80">
              <strong className="font-semibold text-[#002147]">Información básica de privacidad:</strong> Responsable: {CONTACT_INFO.legalName} (NIF {CONTACT_INFO.cif}). Finalidad: valorar tu tapicería mediante fotografías y gestionar tu solicitud de presupuesto por WhatsApp. Más información en{' '}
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
        </div>
      </section>

      {/* 6. PREGUNTAS FRECUENTES (Columna única editorial, 100 % en el DOM para SEO) */}
      <section className="py-12 sm:py-16 lg:py-24 bg-white border-b border-slate-200/70">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-10">
            <p className="text-xs uppercase tracking-[0.06em] font-medium text-[#0C65A1] mb-1.5">
              Dudas habituales antes de solicitar visita
            </p>
            <h2 className="font-editorial-display text-[1.7rem] sm:text-3xl font-medium text-[#002147] tracking-[-0.015em] text-balance">
              Preguntas frecuentes sobre limpieza de sofás, tapicerías y colchones en Vigo
            </h2>
          </div>

          <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
            {SERVICIO_SOFAS_FAQS.map((faq) => (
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

      {/* 7. ENLACES RELACIONADOS Y CIERRE (#FAF9F6, pb-28 móvil contra barra fija y bolita Mimo) */}
      <section className="pt-12 pb-28 sm:py-16 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] mb-6 sm:mb-8">
            Servicios relacionados de cuidado textil y hogar en Vigo
          </h2>

          <div className="divide-y divide-slate-200/80 md:divide-y-0 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 md:gap-8 mb-10 sm:mb-12">
            {ENLACES_RELACIONADOS.map((rel) => (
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
                  trackWhatsAppClick('/limpieza-sofas-vigo', 'service_detail_footer', {
                    service_id: 'limpieza-sofas',
                  })
                }
                className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Pedir presupuesto con fotos</span>
              </a>
              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() => trackPhoneClick('/limpieza-sofas-vigo', 'service_detail')}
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
