import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import heroCasasImg from '../assets/images/limpieza_casas_vigo_1795601216889.webp';
import { LIMPIEZA_CASAS_DATA } from '../data/servicePagesData';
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

interface HomeCleaningPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const HOME_NAV_LINKS = [
  { href: '/limpieza-casas-vigo', label: 'Casas y pisos particulares' },
  { href: '/limpieza-sofas-vigo', label: 'Sofás y colchones a domicilio' },
  { href: '/textiles-hogar-vigo', label: 'Cortinas y edredones' },
  { href: '/colada-familiar-vigo', label: 'Colada y planchado' },
  { href: '/limpieza-profesional-vigo', label: 'Oficinas y comunidades →' },
];

const STORE_ROUTE_BY_ID: Record<string, string> = {
  'as-teixugueiras': '/tienda-mimos-navia-vigo',
  'gregorio-espino': '/tienda-mimos-gregorio-espino-vigo',
  'rua-venezuela': '/tienda-mimos-venezuela-vigo',
};

const ZONA_CHIPS = [
  'Navia / Coia / Bouzas',
  'Centro / Venezuela / Gregorio Espino',
  'Teis / Lavadores / Castrelos',
  'Alcabre / Coruxo / Oia / Samil',
  'Redondela / Nigrán / Gondomar',
  'Mos / O Porriño / Ponteareas',
  'Otra zona de Vigo o comarca',
] as const;

const VIVIENDA_CHIPS = [
  'Piso 1–2 habitaciones',
  'Piso 3–4 habitaciones',
  'Casa o chalet',
] as const;

const FRECUENCIA_CHIPS = [
  'Mantenimiento semanal',
  'Mantenimiento quincenal',
  'Mantenimiento mensual',
  'Limpieza puntual / puesta a punto (mín. 2 h)',
  'Necesito asesoramiento',
] as const;

const EXTRAS_CHIPS = [
  'Solo limpieza de casa',
  'Sofá o colchón a domicilio',
  'Colada o planchado',
  'Cortinas / edredones',
  'Alfombras (especialista)',
] as const;

export const HomeCleaningPage: React.FC<HomeCleaningPageProps> = ({
  onNavigate,
}) => {
  const [zonaSeleccionada, setZonaSeleccionada] = useState<string>(
    ZONA_CHIPS[0]
  );
  const [tipoVivienda, setTipoVivienda] = useState<string>(VIVIENDA_CHIPS[0]);
  const [frecuencia, setFrecuencia] = useState<string>(FRECUENCIA_CHIPS[0]);
  const [extras, setExtras] = useState<string[]>([EXTRAS_CHIPS[0]]);
  const [observaciones, setObservaciones] = useState('');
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

  const heroWhatsappHref = buildMimoWhatsAppUrl(
    'Hola, Mimo. Quiero pedir valoración para limpieza de una vivienda particular en Vigo.'
  );

  const toggleExtra = (item: string) => {
    setPreparedReady(false);
    setCopyStatus('idle');
    if (item === 'Solo limpieza de casa') {
      setExtras(['Solo limpieza de casa']);
      return;
    }
    setExtras((prev) => {
      const withoutSolo = prev.filter((x) => x !== 'Solo limpieza de casa');
      const exists = withoutSolo.includes(item);
      const next = exists
        ? withoutSolo.filter((x) => x !== item)
        : [...withoutSolo, item];
      return next.length > 0 ? next : ['Solo limpieza de casa'];
    });
  };

  const buildHomeCleaningMessage = () => {
    const lines = [
      'Hola, Mimo. Quiero solicitar valoración a medida para limpieza de vivienda particular.',
      `Zona: ${zonaSeleccionada}`,
      `Vivienda: ${tipoVivienda}`,
      `Modalidad / frecuencia: ${frecuencia}`,
      `Extras de interés: ${extras.join(', ')}`,
    ];
    if (observaciones.trim()) {
      lines.push(`Observaciones: ${observaciones.trim()}`);
    }
    return lines.join('\n');
  };

  const whatsappFormHref = buildMimoWhatsAppUrl(buildHomeCleaningMessage());

  const handlePrepare = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aceptoPrivacidad) {
      setErrorMsg(
        'Acepta la política de privacidad para preparar el mensaje hacia WhatsApp.'
      );
      return;
    }
    setErrorMsg('');
    setPreparedReady(true);
    setCopyStatus('idle');
    trackFormPrepared('/limpieza-casas-vigo', 'home_cleaning_quote');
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
      await navigator.clipboard.writeText(buildHomeCleaningMessage());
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
      {/* Sub-navegación editorial entre divisiones del hogar */}
      <nav
        aria-label="Servicios para viviendas particulares en Vigo"
        className="bg-white border-b border-slate-200/80"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-0.5 py-0.5 text-xs sm:text-sm">
            {HOME_NAV_LINKS.map((item) => {
              const isActive = item.href === '/limpieza-casas-vigo';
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
          { label: 'Limpieza de casas en Vigo' },
        ]}
        onNavigate={onNavigate}
        kicker="Personal propio en Régimen General · Mín. 2 horas · Seguro RC en Vigo"
        title={LIMPIEZA_CASAS_DATA.h1}
        description={LIMPIEZA_CASAS_DATA.subtitulo}
        mobileDescription="Limpieza periódica o puesta a punto de casas y pisos en Vigo (mín. 2 h) con personal propio asegurado, custodia de llaves opcional y extras textiles."
        note={
          <span>
            <strong className="font-semibold text-[#002147]">
              Condiciones claras desde el primer contacto:
            </strong>{' '}
            mínimo{' '}
            <strong className="font-semibold text-[#002147]">2 horas</strong>{' '}
            por servicio, productos a elección del cliente,{' '}
            <strong className="font-semibold text-[#002147]">
              custodia de llaves
            </strong>{' '}
            disponible y atención presencial en Vigo. No realizamos limpiezas fin de obra.
          </span>
        }
        mobileNoteLabel="Nota sobre condiciones y alcance"
        mobileNoteHideLabel="Ocultar condiciones del servicio"
        whatsappHref={heroWhatsappHref}
        whatsappLabel="Pedir valoración con Mimo"
        onWhatsAppClick={() =>
          trackWhatsAppClick('/limpieza-casas-vigo', 'home_cleaning_hero', {
            service_id: 'limpieza-casas-vigo',
          })
        }
        secondaryAction={{
          label: 'Preparar valoración en 30 s',
          href: '#presupuesto-limpieza-casas',
          isInternalRoute: false,
        }}
        image={{
          src: heroCasasImg,
          alt: 'Vivienda particular luminosa y limpia en Vigo con suelo de madera y cocina despejada',
          caption:
            'Equipo propio asegurado en Vigo y comarca (desde 2011): mantenimiento periódico o puesta a punto combinable con tapicerías, colada y cortinas.',
          fallbackTitle: 'Limpieza de casas particulares en Vigo',
          fallbackSubtitle:
            'Personal propio en Régimen General · Mín. 2 horas · Seguro RC',
        }}
      />

      {/* 2. Respaldo físico en Vigo (3 tiendas propias con teléfono directo y ficha) */}
      <section
        aria-labelledby="respaldo-tiendas-casas-heading"
        className="py-8 sm:py-10 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ShieldCheck
                className="w-4 h-4 text-[#13733B] shrink-0"
                aria-hidden="true"
              />
              <h2
                id="respaldo-tiendas-casas-heading"
                className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]"
              >
                Desde 2011 en Vigo · {TIENDAS_PROPIAS.length} tiendas físicas propias
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Respaldo presencial en mostrador para llaves, consultas y cuidado textil.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {TIENDAS_PROPIAS.map((t) => {
              const storeUrl = STORE_ROUTE_BY_ID[t.id] || '/puntos-mimos';
              const cleanTel = `tel:+34${t.telefono.replace(/\s+/g, '')}`;
              return (
                <article
                  key={t.id}
                  className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-semibold text-[#002147]">
                      {t.nombre_mostrado}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 flex items-start gap-1.5">
                      <MapPin
                        className="w-3.5 h-3.5 text-[#0C65A1] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        {t.direccion} · {t.codigo_postal} {t.localidad}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200/70">
                    <a
                      href={cleanTel}
                      onClick={() =>
                        trackPhoneClick(
                          '/limpieza-casas-vigo',
                          `home_cleaning_store_${t.id}`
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
                      className="inline-flex items-center gap-1 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline"
                    >
                      <span>Ver ficha de tienda →</span>
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Qué limpiamos dentro de tu casa */}
      <section
        aria-labelledby="estancias-casas-heading"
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
                Alcance interior por estancias · Mínimo 2 horas
              </p>
            </div>
            <h2
              id="estancias-casas-heading"
              className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
            >
              Qué limpiamos en tu casa o piso en Vigo
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
              Organizamos cada visita (mínimo 2 horas) alrededor de las estancias prioritarias de tu vivienda y según tus preferencias de productos.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {LIMPIEZA_CASAS_DATA.estanciasQueLimpiamos.map((estancia) => (
              <article
                key={estancia.index}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-2.5"
              >
                <p className="text-xs font-mono font-medium text-[#0C65A1] tabular-nums">
                  {estancia.index} · Estancia
                </p>
                <h3 className="font-editorial-display text-lg font-medium text-[#002147] leading-snug">
                  {estancia.titulo}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {estancia.detalle}
                </p>
              </article>
            ))}
          </div>

          <div className="rounded-2xl border border-[#0C65A1]/25 bg-[#F4F9FE] p-5 sm:p-6 flex items-start gap-3.5">
            <AlertCircle
              className="w-5 h-5 text-[#0C65A1] shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-semibold text-[#002147]">
                Condiciones transparentes del servicio doméstico
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {LIMPIEZA_CASAS_DATA.alcanceTransparente}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Modalidades claras + Ecosistema Hogar Mimos */}
      <section
        aria-labelledby="modalidades-casas-heading"
        className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="space-y-8">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Mantenimiento periódico o puesta a punto
              </p>
              <h2
                id="modalidades-casas-heading"
                className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Modalidades adaptadas a tu hogar desde 2 horas por servicio
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                Cada piso o casa se valora gratis a medida según superficie, número de baños, estado y periodicidad, sin tarifas genéricas inventadas.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {LIMPIEZA_CASAS_DATA.modalidades.map((mod) => (
                <article
                  key={mod.id}
                  className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 sm:p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-3">
                    <p className="text-xs font-medium text-[#0C65A1]">
                      {mod.etiqueta}
                    </p>
                    <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]">
                      {mod.titulo}
                    </h3>
                    <p className="text-sm text-slate-600 leading-[1.65]">
                      {mod.descripcion}
                    </p>
                    <ul className="divide-y divide-slate-200/70 border-t border-slate-200/70 pt-1 text-xs sm:text-sm text-slate-700">
                      {mod.puntos.map((pt) => (
                        <li
                          key={pt}
                          className="py-2.5 flex items-start gap-2.5 leading-relaxed"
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

                  <div className="pt-2 border-t border-slate-200/70">
                    <a
                      href={buildMimoWhatsAppUrl(
                        `Hola, Mimo. Quiero solicitar valoración para ${mod.titulo.toLowerCase()} (mín. 2 h) en mi vivienda.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick(
                          '/limpieza-casas-vigo',
                          `modality_${mod.id}`
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] w-full sm:w-auto px-6 py-3 rounded-full bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm transition-colors whitespace-nowrap"
                    >
                      <MessageCircle
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Valorar esta modalidad</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Diferencial único de Mimos en el hogar */}
          <div className="border-t border-slate-200/80 pt-12 space-y-6">
            <div className="max-w-3xl space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Todo en un mismo equipo
              </p>
              <h2 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15]">
                Combina limpieza de casa, sofás, colchones, colada y cortinas
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                Resuelve la limpieza de tu vivienda y el cuidado textil con un único interlocutor en Vigo: planta propia de tintorería y lavandería en Navia, equipo a domicilio para tapicerías y recogida de alfombras con taller especialista.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {LIMPIEZA_CASAS_DATA.serviciosCombinablesMimos.map((srv) => (
                <article
                  key={srv.href}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 flex flex-col justify-between space-y-4 hover:border-[#0C65A1] transition-colors"
                >
                  <div className="space-y-2">
                    <h3 className="font-editorial-display text-lg font-medium text-[#002147] leading-snug">
                      {srv.titulo}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {srv.descripcion}
                    </p>
                  </div>
                  <a
                    href={srv.href}
                    onClick={(e) => onNavigate(srv.href, e)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline"
                  >
                    <span>{srv.cta}</span>
                    <ArrowUpRight
                      className="w-4 h-4 shrink-0"
                      aria-hidden="true"
                    />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Bloque anti-objeciones (RD 893/2024, Seguro RC y respaldo físico) */}
      <section
        aria-labelledby="comparativa-rd-heading"
        className="py-12 sm:py-16 lg:py-22 bg-[#F4F9FE] border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
              Seguridad jurídica frente a la economía informal
            </p>
            <h2
              id="comparativa-rd-heading"
              className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
            >
              Por qué elegir plantilla propia asegurada frente a contratar por tu cuenta
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-[1.65]">
              Al delegar en empresa local evitas ejercer de empleador doméstico bajo el Real Decreto 893/2024 y cuentas con cobertura de daños y 3 establecimientos reales en Vigo.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200/80 bg-white">
            <table className="w-full text-left border-collapse min-w-[620px]">
              <caption className="sr-only">
                Comparativa entre contratar a Tintorería y Limpieza Mimos y un acuerdo particular informal bajo el Real Decreto 893/2024
              </caption>
              <thead>
                <tr className="bg-[#002147] text-white text-xs sm:text-sm">
                  <th
                    scope="col"
                    className="py-3.5 px-4 sm:px-6 font-semibold w-1/4"
                  >
                    Aspecto clave
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 sm:px-6 font-semibold w-[37.5%]"
                  >
                    Con Tintorería y Limpieza Mimos
                  </th>
                  <th
                    scope="col"
                    className="py-3.5 px-4 sm:px-6 font-semibold w-[37.5%] text-slate-200"
                  >
                    Particular sin alta / acuerdo informal
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 text-xs sm:text-sm">
                {LIMPIEZA_CASAS_DATA.comparativaConfianza.map((fila) => (
                  <tr key={fila.criterio} className="align-top">
                    <th
                      scope="row"
                      className="py-4 px-4 sm:px-6 font-semibold text-[#002147] bg-[#FAF9F6]"
                    >
                      {fila.criterio}
                    </th>
                    <td className="py-4 px-4 sm:px-6 text-slate-800 leading-relaxed">
                      <span className="inline-flex items-start gap-2">
                        <ShieldCheck
                          className="w-4 h-4 text-[#13733B] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{fila.mimos}</span>
                      </span>
                    </td>
                    <td className="py-4 px-4 sm:px-6 text-slate-600 leading-relaxed">
                      {fila.informal}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. Filtro de alcance: Qué SÍ incluye vs Qué NO incluye */}
      <section
        aria-labelledby="alcance-casas-heading"
        className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
              Transparencia operativa antes de pedir presupuesto
            </p>
            <h2
              id="alcance-casas-heading"
              className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15]"
            >
              Qué incluye y qué NO incluye nuestro servicio residencial
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="rounded-2xl border border-[#13733B]/30 bg-[#FAF9F6] p-6 sm:p-7 space-y-4">
              <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                Qué SÍ incluye en tu vivienda
              </h3>
              <ul className="divide-y divide-slate-200/70 border-t border-slate-200/70 text-xs sm:text-sm text-slate-700">
                {LIMPIEZA_CASAS_DATA.checklistIncluye.map((item) => (
                  <li
                    key={item}
                    className="py-2.5 flex items-start gap-2.5 leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#13733B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-7 space-y-4">
              <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                Qué NO incluye este servicio
              </h3>
              <ul className="divide-y divide-slate-200/70 border-t border-slate-200/70 text-xs sm:text-sm text-slate-600">
                {LIMPIEZA_CASAS_DATA.checklistNoIncluye.map((item) => (
                  <li
                    key={item}
                    className="py-2.5 flex items-start gap-2.5 leading-relaxed"
                  >
                    <XCircle
                      className="w-4 h-4 text-slate-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* 7. Micro-formulario rápido móvil por selecciones táctiles */}
      <section
        id="presupuesto-limpieza-casas"
        aria-labelledby="form-limpieza-casas-heading"
        className="scroll-mt-20 py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:p-10 space-y-6">
            <div className="space-y-2.5">
              <div className="flex items-center gap-3">
                <img
                  src="/images/ositos/osito-furgoneta.webp"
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
                  Sin formularios largos · Cualificación en 4 toques con Mimo
                </p>
              </div>
              <h2
                id="form-limpieza-casas-heading"
                className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em]"
              >
                Prepara tu valoración a medida en 30 segundos
              </h2>
              <p className="text-sm text-slate-600 leading-[1.65]">
                Marca las opciones de tu vivienda para abrir WhatsApp con tu solicitud ya redactada, o llámanos directamente al{' '}
                <a
                  href={CONTACT_INFO.phoneHref}
                  onClick={() =>
                    trackPhoneClick(
                      '/limpieza-casas-vigo',
                      'home_cleaning_form_tel'
                    )
                  }
                  className="font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline tabular-nums"
                >
                  {CONTACT_INFO.phoneDisplay}
                </a>
                .
              </p>
            </div>

            <form onSubmit={handlePrepare} noValidate className="space-y-6">
              {/* Paso 1: Zona */}
              <fieldset className="space-y-2.5">
                <legend className="text-sm font-medium text-[#002147]">
                  1. ¿En qué zona de Vigo o comarca está la vivienda?
                </legend>
                <div className="flex flex-wrap gap-2">
                  {ZONA_CHIPS.map((zona) => {
                    const active = zonaSeleccionada === zona;
                    return (
                      <button
                        key={zona}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setZonaSeleccionada(zona);
                          setPreparedReady(false);
                          setCopyStatus('idle');
                        }}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer text-left ${
                          active
                            ? 'bg-[#002147] border-[#002147] text-white'
                            : 'bg-[#FAF9F6] border-slate-300 text-[#002147] hover:border-[#0C65A1]'
                        }`}
                      >
                        {zona}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Paso 2: Tipo de vivienda */}
              <fieldset className="space-y-2.5">
                <legend className="text-sm font-medium text-[#002147]">
                  2. Tipo de vivienda
                </legend>
                <div className="flex flex-wrap gap-2">
                  {VIVIENDA_CHIPS.map((tipo) => {
                    const active = tipoVivienda === tipo;
                    return (
                      <button
                        key={tipo}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setTipoVivienda(tipo);
                          setPreparedReady(false);
                          setCopyStatus('idle');
                        }}
                        className={`min-h-[44px] px-4 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#002147] border-[#002147] text-white'
                            : 'bg-[#FAF9F6] border-slate-300 text-[#002147] hover:border-[#0C65A1]'
                        }`}
                      >
                        {tipo}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Paso 3: Frecuencia */}
              <fieldset className="space-y-2.5">
                <legend className="text-sm font-medium text-[#002147]">
                  3. Frecuencia o modalidad deseada
                </legend>
                <div className="flex flex-wrap gap-2">
                  {FRECUENCIA_CHIPS.map((freq) => {
                    const active = frecuencia === freq;
                    return (
                      <button
                        key={freq}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setFrecuencia(freq);
                          setPreparedReady(false);
                          setCopyStatus('idle');
                        }}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer text-left ${
                          active
                            ? 'bg-[#002147] border-[#002147] text-white'
                            : 'bg-[#FAF9F6] border-slate-300 text-[#002147] hover:border-[#0C65A1]'
                        }`}
                      >
                        {freq}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              {/* Paso 4: Extras del Hogar (selección múltiple) */}
              <fieldset className="space-y-2.5">
                <legend className="text-sm font-medium text-[#002147]">
                  4. Extras combinables (opcional, puedes marcar varios)
                </legend>
                <div className="flex flex-wrap gap-2">
                  {EXTRAS_CHIPS.map((extra) => {
                    const active = extras.includes(extra);
                    return (
                      <button
                        key={extra}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleExtra(extra)}
                        className={`min-h-[44px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors cursor-pointer text-left ${
                          active
                            ? 'bg-[#F4F9FE] border-[#0C65A1] text-[#002147] font-semibold'
                            : 'bg-white border-slate-300 text-slate-700 hover:border-[#0C65A1]'
                        }`}
                      >
                        {extra}
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="hc-observaciones"
                  className="block text-sm font-medium text-[#002147] mb-1.5"
                >
                  Observaciones breves (opcional: custodia de llaves, preferencia de productos, baños...)
                </label>
                <textarea
                  id="hc-observaciones"
                  rows={2}
                  value={observaciones}
                  onChange={(e) => {
                    setObservaciones(e.target.value);
                    setPreparedReady(false);
                  }}
                  placeholder="Ej.: 2 baños, preferimos usar nuestros productos en casa y consultar custodia de llaves..."
                  className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-[#FAF9F6] text-base lg:text-sm text-slate-900 placeholder:text-slate-500 focus:bg-white focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                />
              </div>

              <label className="flex items-start gap-3 min-h-[44px] py-1.5 text-xs sm:text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={aceptoPrivacidad}
                  aria-invalid={Boolean(errorMsg && !aceptoPrivacidad)}
                  aria-describedby={errorMsg ? 'hc-error-msg' : undefined}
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
                  de {CONTACT_INFO.legalName} (NIF {CONTACT_INFO.cif}) para preparar mi solicitud hacia WhatsApp.
                </span>
              </label>

              {errorMsg && (
                <p
                  id="hc-error-msg"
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
                  Preparar solicitud para WhatsApp
                </button>
              ) : (
                <div
                  role="status"
                  aria-live="polite"
                  className="p-5 rounded-2xl bg-[#F4F9FE] space-y-3"
                >
                  <p className="text-xs sm:text-sm font-medium text-[#002147]">
                    Mensaje listo para enviar a Mimo ({CONTACT_INFO.whatsappNumber}):
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      ref={whatsappReadyRef}
                      href={whatsappFormHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick(
                          '/limpieza-casas-vigo',
                          'home_cleaning_form_send',
                          {
                            service_id: 'limpieza-casas-vigo',
                          }
                        )
                      }
                      className="flex-1 inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm py-3 px-5 rounded-full transition-colors sm:whitespace-nowrap focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:ring-offset-2"
                    >
                      <MessageCircle
                        className="w-4 h-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Solicitar valoración por WhatsApp</span>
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
                          <span>Texto copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>Copiar mensaje</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div role="status" aria-live="polite" className="min-h-0">
                    {copyStatus === 'copied' && (
                      <span className="sr-only">
                        Mensaje copiado al portapapeles.
                      </span>
                    )}
                    {copyStatus === 'error' && (
                      <p className="text-xs text-[#9E440E] font-medium">
                        No se pudo copiar automáticamente en este navegador; pulsa «Solicitar valoración por WhatsApp» para enviarlo directamente.
                      </p>
                    )}
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* 8. Cobertura local en barrios de Vigo y comarca */}
      <section
        aria-labelledby="cobertura-casas-heading"
        className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
              Desplazamiento en Vigo y área de influencia
            </p>
            <h2
              id="cobertura-casas-heading"
              className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15]"
            >
              Barrios de Vigo y comarca donde trabajamos
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
              Nuestro equipo de limpieza doméstica atiende viviendas en Vigo urbano, parroquias residenciales y municipios cercanos confirmando ruta y horario con Mimo.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <article className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 sm:p-7 space-y-3">
              <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                Barrios y parroquias de Vigo
              </h3>
              <p className="text-sm text-slate-700 leading-[1.7]">
                {LIMPIEZA_CASAS_DATA.coberturaGeografica.vigoBarrios.join(' · ')}
              </p>
            </article>

            <article className="rounded-2xl border border-[#0C65A1]/25 bg-[#F4F9FE] p-6 sm:p-7 space-y-3">
              <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                Comarca y municipios del área metropolitana
              </h3>
              <p className="text-sm text-slate-700 leading-[1.7]">
                {LIMPIEZA_CASAS_DATA.coberturaGeografica.comarcaMunicipios.join(
                  ' · '
                )}
              </p>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1 border-t border-slate-200/70">
                Además, si quieres entregar o recoger prendas sueltas, colada o alfombras presencialmente, puedes consultar nuestros{' '}
                <a
                  href="/puntos-mimos"
                  onClick={(e) => onNavigate('/puntos-mimos', e)}
                  className="font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline"
                >
                  puntos colaboradores de recepción textil
                </a>
                .
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 9. Preguntas frecuentes (Columna única editorial) + Enrutador + Pie */}
      <section
        aria-labelledby="faq-casas-heading"
        className="py-12 sm:py-16 lg:py-22 bg-[#FAF9F6]"
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div>
            <div className="mb-8 space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Dudas habituales antes de contratar
              </p>
              <h2
                id="faq-casas-heading"
                className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Preguntas frecuentes sobre limpieza de casas en Vigo
              </h2>
            </div>

            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {LIMPIEZA_CASAS_DATA.preguntasFrecuentes.map((faq) => (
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

          {/* Enrutador anti-canibalización */}
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
              ¿Buscas limpieza para tu comunidad, oficina o apartamento turístico?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Para atender cada inmueble con su protocolo específico, contamos con secciones separadas para empresas/comunidades y viviendas vacacionales VUT:
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="/limpieza-profesional-vigo"
                onClick={(e) => onNavigate('/limpieza-profesional-vigo', e)}
                className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-5 py-3 rounded-full bg-white border border-slate-300 hover:border-[#002147] text-[#002147] text-xs sm:text-sm font-medium transition-colors"
              >
                <span>Comunidades, oficinas y locales</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
              <a
                href="/limpieza-apartamentos-turisticos-vigo"
                onClick={(e) =>
                  onNavigate('/limpieza-apartamentos-turisticos-vigo', e)
                }
                className="inline-flex items-center justify-center gap-1.5 min-h-[48px] px-5 py-3 rounded-full bg-white border border-slate-300 hover:border-[#002147] text-[#002147] text-xs sm:text-sm font-medium transition-colors"
              >
                <span>Apartamentos turísticos (VUT)</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <a
              href="/"
              onClick={(e) => onNavigate('/', e)}
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-slate-600 hover:text-[#002147] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Volver a la portada de Tintorería Mimos Navia</span>
            </a>

            <a
              href={CONTACT_INFO.phoneHref}
              onClick={() =>
                trackPhoneClick(
                  '/limpieza-casas-vigo',
                  'home_cleaning_footer_tel'
                )
              }
              className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-full bg-white border border-slate-300 hover:border-[#002147] text-[#002147] text-sm font-medium transition-colors whitespace-nowrap"
            >
              <Phone
                className="w-4 h-4 text-[#0C65A1] shrink-0"
                aria-hidden="true"
              />
              <span className="tabular-nums">
                Llamar al {CONTACT_INFO.phoneDisplay}
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};
