import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowUpRight,
  Camera,
  Check,
  CheckCircle2,
  Copy,
  FileCheck2,
  MessageCircle,
  Phone,
  ShieldAlert,
  Store,
  XCircle,
} from 'lucide-react';
import heroPielesImg from '../assets/images/limpieza_pieles_taller_1794589256487.webp';
import texturasPielImg from '../assets/images/tipos_piel_texturas_1794589256117.webp';
import { SERVICIO_PIELES_DATA } from '../data/servicePagesData';
import {
  TIENDAS_PROPIAS,
  PUNTOS_COLABORADORES,
  ZONAS_SERVICIO,
  CONTACT_INFO,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import {
  trackFormPrepared,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/analytics';
import { PageHeroLight } from './PageHeroLight';

interface LeatherCleaningPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const PRENDA_OPTIONS = [
  'Cazadora o chaqueta',
  'Abrigo largo o chaquetón',
  'Falda o pantalón',
  'Prenda mixta (tejido + piel)',
  'Abrigo o cuello de peletería',
  'Otra pieza de piel',
];

const MATERIAL_PIEL_OPTIONS = [
  'No estoy seguro / Prefiero enviar foto',
  'Cuero liso o napa',
  'Ante (gamuza)',
  'Nobuk',
  'Serraje o pecarí',
  'Doble faz / Napalán',
  'Prenda mixta o peletería natural',
  'Polipiel / Skay / Charol',
];

const DELIVERY_MODE_OPTIONS = [
  'Llevarla a una tienda propia Mimos en Vigo',
  'Depositarla en un punto colaborador de la comarca',
  'Consultar recogida a domicilio (importe mínimo a consultar)',
];

const LEATHER_PRESELECT_MAP: Record<
  string,
  { material: string; prenda?: string }
> = {
  'napa-liso': { material: 'Cuero liso o napa' },
  ante: { material: 'Ante (gamuza)' },
  nobuk: { material: 'Nobuk' },
  'serraje-pecari': { material: 'Serraje o pecarí' },
  'doble-faz': {
    material: 'Doble faz / Napalán',
    prenda: 'Abrigo largo o chaquetón',
  },
  'mixtas-peleteria': {
    material: 'Prenda mixta o peletería natural',
    prenda: 'Prenda mixta (tejido + piel)',
  },
};

const STORE_ROUTE_BY_ID: Record<string, string> = {
  'as-teixugueiras': '/tienda-mimos-navia-vigo',
  'gregorio-espino': '/tienda-mimos-gregorio-espino-vigo',
  'rua-venezuela': '/tienda-mimos-venezuela-vigo',
};

const CHECKLIST_FOTOS_PIEL = [
  'Foto frontal completa de la prenda colgada con buena luz natural.',
  'Foto de cerca del tejido o grano de la piel y de posibles rozaduras o manchas.',
  'Foto de la etiqueta interior de composición y conservación (si la conserva).',
  'Indícanos si se mojó con lluvia o si se aplicó algún producto o crema previa.',
];

export const LeatherCleaningPage: React.FC<LeatherCleaningPageProps> = ({
  onNavigate,
}) => {
  const [tipoPrenda, setTipoPrenda] = useState(PRENDA_OPTIONS[0]);
  const [tipoPiel, setTipoPiel] = useState(MATERIAL_PIEL_OPTIONS[0]);
  const [localidad, setLocalidad] = useState('Vigo');
  const [modalidadEntrega, setModalidadEntrega] = useState(
    DELIVERY_MODE_OPTIONS[0]
  );
  const [observaciones, setObservaciones] = useState('');
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'error'>(
    'idle'
  );
  const [consultNotice, setConsultNotice] = useState('');
  const [texturesImgError, setTexturesImgError] = useState(false);

  const prendaSelectRef = useRef<HTMLSelectElement | null>(null);

  const buildLeatherWhatsAppMessage = () => {
    const lines = [
      'Hola, Mimo. Quiero consultar la limpieza de una prenda de piel o cuero.',
      `Prenda: ${tipoPrenda}`,
      `Tipo de piel / material: ${tipoPiel}`,
      `Localidad: ${localidad}`,
      `Entrega / recogida preferida: ${modalidadEntrega}`,
    ];
    if (observaciones.trim()) {
      lines.push(`Manchas, roces o detalles previos: ${observaciones.trim()}`);
    }
    lines.push(
      'En cuanto abramos el chat te envío fotos de la prenda (y de la etiqueta si la conserva) para que podáis valorarla.'
    );
    return lines.join('\n');
  };

  const whatsappUrl = buildMimoWhatsAppUrl(buildLeatherWhatsAppMessage());

  const handleCopy = async () => {
    try {
      if (
        !navigator.clipboard ||
        typeof navigator.clipboard.writeText !== 'function'
      ) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(buildLeatherWhatsAppMessage());
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 3000);
    } catch {
      setCopyStatus('error');
      setTimeout(() => setCopyStatus('idle'), 4500);
    }
  };

  const selectLeatherAndConsult = (leatherId: string, leatherTitle: string) => {
    const preset = LEATHER_PRESELECT_MAP[leatherId];
    if (preset) {
      setTipoPiel(preset.material);
      if (preset.prenda) {
        setTipoPrenda(preset.prenda);
      }
    }
    setConsultNotice(`Consulta preparada para: ${leatherTitle}.`);
    const target = document.getElementById('presupuestar-piel');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
    prendaSelectRef.current?.focus({ preventScroll: true });
  };

  return (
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
            { label: 'Limpieza de pieles y cuero' },
          ]}
          onNavigate={onNavigate}
          kicker="Tratamiento técnico de piel natural · Valoración previa caso por caso"
          title={SERVICIO_PIELES_DATA.h1}
          description={SERVICIO_PIELES_DATA.subtituloCabecera}
          mobileDescription="Limpieza, nutrición y acabado técnico en Vigo para cuero liso, napa, ante, nobuk, doble faz y peletería sin acartonar la piel."
          note={SERVICIO_PIELES_DATA.aclaracionServicio}
          mobileNoteLabel="Nota sobre valoración previa y plazos"
          mobileNoteHideLabel="Ocultar aclaración del servicio"
          whatsappHref={whatsappUrl}
          whatsappLabel="Consultar prenda con Mimo"
          onWhatsAppClick={() =>
            trackWhatsAppClick(SERVICIO_PIELES_DATA.url, 'service_detail', {
              service_id: 'pieles-y-cuero',
            })
          }
          secondaryAction={{
            label: 'Preparar consulta por foto',
            href: '#presupuestar-piel',
            icon: <Camera className="w-4 h-4 shrink-0" aria-hidden="true" />,
            isInternalRoute: false,
          }}
          image={{
            src: heroPielesImg,
            alt: 'Revisión profesional de cazadoras de ante y cuero napa en taller especializado de tintorería',
            caption:
              'Inspección previa de curtido, elasticidad, costuras y solidez del color antes de definir el tratamiento.',
            fallbackTitle: 'Limpieza especializada de pieles, cuero y ante',
            fallbackSubtitle:
              'Revisión previa individualizada en Tintorería Mimos Vigo',
          }}
        />

        {/* 2. TIPOS DE PIELES Y ACABADOS */}
        <section
          aria-labelledby="tipos-pieles-heading"
          className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center mb-10 sm:mb-12">
              <div className="lg:col-span-7 space-y-3">
                <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                  Identifica el curtido y acabado de tu prenda
                </p>
                <h2
                  id="tipos-pieles-heading"
                  className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                >
                  ¿Qué tipos de pieles y acabados tratamos?
                </h2>
                <p className="text-sm sm:text-base text-slate-600 leading-[1.65] max-w-2xl">
                  Aunque dos cazadoras parezcan similares, la absorción frente al agua, las manchas y los productos cambia por completo según si la pieza muestra el{' '}
                  <strong className="font-semibold text-[#002147]">lado flor</strong>{' '}
                  (cara exterior más compacta) o el{' '}
                  <strong className="font-semibold text-[#002147]">lado carne</strong>{' '}
                  (cara interior afelpada).
                </p>
              </div>

              <div className="lg:col-span-5">
                <figure>
                  <div className="rounded-2xl overflow-hidden bg-[#F4F9FE]">
                    {texturesImgError ? (
                      <div className="aspect-[4/3] bg-[#F4F9FE] flex items-center justify-center p-6 text-center text-xs sm:text-sm text-[#002147] font-semibold">
                        Comparativa visual de napa lisa, ante afelpado y nobuk esmerilado
                      </div>
                    ) : (
                      <img
                        src={texturasPielImg}
                        alt="Comparativa de texturas entre cuero napa liso, ante aterciopelado y nobuk de grano fino"
                        width={1200}
                        height={896}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() => setTexturesImgError(true)}
                        className="w-full aspect-[4/3] object-cover"
                      />
                    )}
                  </div>
                  <figcaption className="mt-2.5 text-xs text-slate-600 leading-relaxed">
                    De izquierda a derecha: cuero napa liso (lado flor), ante (lado carne) y nobuk (lado flor pulido).
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
              {SERVICIO_PIELES_DATA.tiposPieles.map((piel) => (
                <article
                  key={piel.id}
                  className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-2">
                    <p className="text-xs font-mono font-medium text-[#0C65A1]">
                      {piel.grupo}
                    </p>
                    <h3 className="font-editorial-display text-xl font-medium text-[#002147] tracking-[-0.015em]">
                      {piel.titulo}
                    </h3>
                    <p className="text-sm text-slate-600 leading-[1.65]">
                      {piel.descripcion}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => selectLeatherAndConsult(piel.id, piel.titulo)}
                    className="inline-flex items-center gap-1.5 min-h-[44px] self-start text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline cursor-pointer transition-colors"
                  >
                    <span>Consultar este tipo de piel</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. ADVERTENCIA PREVENTIVA: PIEL NATURAL VS SINTÉTICOS, RECONSTITUIDO Y CHAROL */}
        <section
          aria-labelledby="sinteticos-comparativa-heading"
          className="py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-8 sm:mb-10 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Importante antes de entregar tu prenda
              </p>
              <h2
                id="sinteticos-comparativa-heading"
                className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Piel natural frente a polipiel, skay, cuero reconstituido y charol
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                Muchas prendas «efecto piel» no son cuero curtido, sino recubrimientos sintéticos o laminados barnizados. Revisamos siempre la etiqueta y el estado del material antes de aceptar la prenda porque no admiten los mismos tratamientos ni reengrases que la piel auténtica.
              </p>
            </div>

            {/* Vista móvil sin desplazamiento horizontal */}
            <div className="md:hidden space-y-4">
              {SERVICIO_PIELES_DATA.comparativaSinteticos.map((fila) => (
                <article
                  key={fila.material}
                  className="rounded-2xl border border-slate-200/80 bg-white p-5 space-y-3"
                >
                  <h3 className="font-editorial-display text-lg font-medium text-[#002147]">
                    {fila.material}
                  </h3>
                  <dl className="space-y-2.5 text-sm border-t border-slate-200/70 pt-3">
                    <div>
                      <dt className="text-xs font-semibold text-[#0C65A1]">
                        Cómo identificarlo
                      </dt>
                      <dd className="text-slate-600 mt-0.5 leading-relaxed">
                        {fila.identificacion}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#0C65A1]">
                        Cuidado adecuado
                      </dt>
                      <dd className="text-slate-600 mt-0.5 leading-relaxed">
                        {fila.comportamiento}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs font-semibold text-[#9E440E]">
                        Riesgo principal si está envejecido
                      </dt>
                      <dd className="text-slate-700 mt-0.5 leading-relaxed">
                        {fila.riesgo}
                      </dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>

            {/* Tabla editorial en escritorio */}
            <div className="hidden md:block rounded-2xl border border-slate-200/80 overflow-hidden bg-white">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F4F9FE] text-[#002147] border-b border-slate-200/80 text-xs">
                    <th scope="col" className="py-4 px-5 font-semibold">
                      Material
                    </th>
                    <th scope="col" className="py-4 px-5 font-semibold">
                      Cómo identificarlo
                    </th>
                    <th scope="col" className="py-4 px-5 font-semibold">
                      Cuidado adecuado
                    </th>
                    <th scope="col" className="py-4 px-5 font-semibold">
                      Riesgo principal si está envejecido
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80">
                  {SERVICIO_PIELES_DATA.comparativaSinteticos.map((fila) => (
                    <tr key={fila.material} className="bg-white align-top">
                      <td className="py-4 px-5 font-semibold text-[#002147] whitespace-nowrap">
                        {fila.material}
                      </td>
                      <td className="py-4 px-5 text-slate-600 leading-relaxed">
                        {fila.identificacion}
                      </td>
                      <td className="py-4 px-5 text-slate-600 leading-relaxed">
                        {fila.comportamiento}
                      </td>
                      <td className="py-4 px-5 text-slate-700 leading-relaxed">
                        {fila.riesgo}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* 4. PROTOCOLO TÉCNICO EN 5 FASES */}
        <section
          aria-labelledby="protocolo-piel-heading"
          className="py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Protocolo técnico en 5 fases
              </p>
              <h2
                id="protocolo-piel-heading"
                className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Por qué limpiar una prenda de piel es distinto a una colada textil
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                Una prenda de piel no solo se limpia: necesita recuperar sus aceites, equilibrar su acabado y secarse sin calor agresivo para conservar la caída original.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-5">
              {SERVICIO_PIELES_DATA.fasesProceso.map((fase) => (
                <article
                  key={fase.num}
                  className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 sm:p-6 flex flex-col"
                >
                  <span className="text-xs font-mono tabular-nums font-medium text-[#0C65A1]">
                    Fase {fase.num}
                  </span>
                  <h3 className="font-editorial-display text-lg font-medium text-[#002147] mt-1.5 mb-2.5 leading-snug">
                    {fase.titulo}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {fase.descripcion}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 5. TRANSPARENCIA TÉCNICA, RD 1453/1987 Y RED FÍSICA DE TIENDAS */}
        <section
          aria-labelledby="transparencia-piel-heading"
          className="py-12 sm:py-16 lg:py-22 bg-[#F4F9FE] border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Columna izquierda: Factores previos de la piel */}
              <div className="lg:col-span-6 space-y-5">
                <div className="space-y-1.5">
                  <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                    Expectativas reales y transparencia
                  </p>
                  <h2
                    id="transparencia-piel-heading"
                    className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
                  >
                    Factores previos que condicionan el resultado en la piel
                  </h2>
                </div>

                <div className="space-y-3.5">
                  {SERVICIO_PIELES_DATA.riesgosInherentes.map((riesgo) => (
                    <article
                      key={riesgo.titulo}
                      className="p-5 rounded-2xl border border-slate-200/80 bg-white space-y-1.5"
                    >
                      <h3 className="text-base font-semibold text-[#002147] flex items-start gap-2.5">
                        <AlertTriangle
                          className="w-4 h-4 text-[#9E440E] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{riesgo.titulo}</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6">
                        {riesgo.detalle}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              {/* Columna derecha: Resguardo RD 1453/1987 y puntos de entrega */}
              <div className="lg:col-span-6 space-y-6">
                <article className="rounded-2xl border border-[#0C65A1]/25 bg-white p-6 sm:p-8 space-y-4">
                  <div className="flex items-start gap-2.5 text-[#0C65A1]">
                    <FileCheck2
                      className="w-5 h-5 shrink-0 mt-1"
                      aria-hidden="true"
                    />
                    <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                      Plazos, valoración y garantías de tu resguardo
                    </h2>
                  </div>

                  <p className="text-sm text-slate-700 leading-relaxed">
                    Al entregar una prenda de piel nos regimos por criterios técnicos claros y por la normativa española del sector (
                    <strong className="font-semibold text-[#002147]">
                      Real Decreto 1453/1987
                    </strong>
                    ):
                  </p>

                  <ul className="space-y-3 text-sm text-slate-700">
                    {SERVICIO_PIELES_DATA.garantiasResguardo.map((garantia) => (
                      <li key={garantia} className="flex items-start gap-2.5">
                        <CheckCircle2
                          className="w-4 h-4 text-[#0C65A1] shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{garantia}</span>
                      </li>
                    ))}
                  </ul>
                </article>

                <article className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-4">
                  <div className="flex items-start justify-between gap-3 flex-wrap">
                    <div className="flex items-start gap-2.5 text-[#002147]">
                      <Store
                        className="w-5 h-5 text-[#0C65A1] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                        Recepción en {TIENDAS_PROPIAS.length} tiendas propias, {PUNTOS_COLABORADORES.length} puntos colaboradores o domicilio
                      </h3>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Entrégalas sin importe mínimo en nuestras {TIENDAS_PROPIAS.length}{' '}
                    tiendas de Vigo o en nuestra red de {PUNTOS_COLABORADORES.length}{' '}
                    puntos colaboradores ({PUNTOS_COLABORADORES.map((p) => p.localidad).join(', ')}). También puedes consultar recogida a domicilio con Mimo.
                  </p>

                  <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80 text-xs">
                    {TIENDAS_PROPIAS.map((t) => {
                      const storeHref = STORE_ROUTE_BY_ID[t.id] || '/puntos-mimos';
                      return (
                        <div
                          key={t.id}
                          className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                        >
                          <div>
                            <p className="font-semibold text-sm text-[#002147]">
                              {t.nombre_mostrado}
                            </p>
                            <p className="text-slate-600 mt-0.5">
                              {t.direccion} · {t.codigo_postal} {t.localidad}
                            </p>
                            <p className="text-slate-600 mt-0.5">{t.horario.resumen}</p>
                          </div>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 shrink-0">
                            <a
                              href={`tel:+34${t.telefono}`}
                              onClick={() =>
                                trackPhoneClick(
                                  SERVICIO_PIELES_DATA.url,
                                  'store_card',
                                  { store_id: t.id }
                                )
                              }
                              className="inline-flex items-center min-h-[44px] font-semibold tabular-nums text-[#0C65A1] hover:text-[#002147] hover:underline"
                            >
                              Tel. {t.telefonos_mostrados}
                            </a>
                            <a
                              href={storeHref}
                              onClick={(e) => onNavigate(storeHref, e)}
                              className="inline-flex items-center min-h-[44px] font-medium text-[#002147] hover:text-[#0C65A1] hover:underline"
                            >
                              Ver ficha de tienda →
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-1">
                    <a
                      href="/puntos-mimos"
                      onClick={(e) => onNavigate('/puntos-mimos', e)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-xs sm:text-sm font-semibold text-[#0C65A1] hover:text-[#002147] hover:underline"
                    >
                      <span>Ver mapa y todos los puntos colaboradores</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CUIDADOS EN CASA Y MITOS A EVITAR */}
        <section
          aria-labelledby="cuidados-casa-piel-heading"
          className="py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10 space-y-2">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Conservación entre temporadas
              </p>
              <h2
                id="cuidados-casa-piel-heading"
                className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Cómo cuidar tu prenda de piel en casa y qué remedios caseros evitar
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
              <article className="lg:col-span-6 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-5">
                <h3 className="font-editorial-display text-xl font-medium text-[#002147] flex items-center gap-2.5">
                  <CheckCircle2
                    className="w-5 h-5 text-[#13733B] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Buenas prácticas recomendadas</span>
                </h3>
                <ul className="space-y-3.5 text-sm text-slate-700 leading-relaxed">
                  {SERVICIO_PIELES_DATA.consejosCasa.map((consejo) => (
                    <li key={consejo} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-4 h-4 text-[#0C65A1] shrink-0 mt-1"
                        aria-hidden="true"
                      />
                      <span>{consejo}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article className="lg:col-span-6 rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-8 space-y-5">
                <h3 className="font-editorial-display text-xl font-medium text-[#002147] flex items-center gap-2.5">
                  <ShieldAlert
                    className="w-5 h-5 text-[#9E440E] shrink-0"
                    aria-hidden="true"
                  />
                  <span>Mitos frecuentes que dañan la piel</span>
                </h3>
                <div className="divide-y divide-slate-200/80">
                  {SERVICIO_PIELES_DATA.mitosEvitar.map((mito) => (
                    <div
                      key={mito.practica}
                      className="py-3.5 first:pt-0 last:pb-0"
                    >
                      <p className="text-sm font-semibold text-[#002147] flex items-start gap-2">
                        <XCircle
                          className="w-4 h-4 text-[#9E440E] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{mito.practica}</span>
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pl-6 mt-1">
                        {mito.motivo}
                      </p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* 7. PREPARADOR DE CONSULTA POR WHATSAPP CON MIMO */}
        <section
          id="presupuestar-piel"
          aria-labelledby="consultor-piel-heading"
          className="scroll-mt-20 py-12 sm:py-16 lg:py-22 bg-white border-b border-slate-200/70"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-left sm:text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5">
              <div className="flex flex-col items-start sm:items-center gap-2">
                <img
                  src="/images/ositos/osito-tintoreria.webp"
                  alt=""
                  aria-hidden="true"
                  width={68}
                  height={68}
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="w-16 h-16 sm:w-[68px] sm:h-[68px] object-contain mix-blend-multiply shrink-0"
                />
                <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                  Valoración previa por foto · WhatsApp {CONTACT_INFO.whatsappNumber}
                </p>
              </div>
              <h2
                id="consultor-piel-heading"
                className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Consulta tu prenda de piel o cuero con Mimo
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                Prepara los datos básicos de tu prenda en un momento y, al abrir WhatsApp con{' '}
                <strong className="font-semibold text-[#002147]">Mimo</strong>, envíanos fotos generales y de la etiqueta para orientarte antes de traerla.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAF9F6] border border-slate-200/80 text-slate-900 p-6 sm:p-8 space-y-5">
              <p role="status" aria-live="polite" className="sr-only">
                {consultNotice}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="piel-prenda"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    1. Tipo de prenda
                  </label>
                  <select
                    ref={prendaSelectRef}
                    id="piel-prenda"
                    value={tipoPrenda}
                    onChange={(e) => setTipoPrenda(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base lg:text-sm text-slate-900 focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  >
                    {PRENDA_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="piel-material"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    2. Tipo de piel o material
                  </label>
                  <select
                    id="piel-material"
                    value={tipoPiel}
                    onChange={(e) => setTipoPiel(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base lg:text-sm text-slate-900 focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  >
                    {MATERIAL_PIEL_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 lg:col-span-1">
                  <label
                    htmlFor="piel-localidad"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    3. Localidad
                  </label>
                  <select
                    id="piel-localidad"
                    value={localidad}
                    onChange={(e) => setLocalidad(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base lg:text-sm text-slate-900 focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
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
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="piel-modalidad"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    4. Cómo prefieres entregarla
                  </label>
                  <select
                    id="piel-modalidad"
                    value={modalidadEntrega}
                    onChange={(e) => setModalidadEntrega(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base lg:text-sm text-slate-900 focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  >
                    {DELIVERY_MODE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="piel-obs"
                    className="block text-sm font-medium text-[#002147] mb-1.5"
                  >
                    5. Manchas, roces o detalles previos (opcional)
                  </label>
                  <input
                    id="piel-obs"
                    type="text"
                    value={observaciones}
                    onChange={(e) => setObservaciones(e.target.value)}
                    placeholder="Ej.: Rozadura en puños y mancha de lluvia en manga"
                    className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-base lg:text-sm text-slate-900 placeholder:text-slate-500 focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1] focus:outline-hidden transition-colors"
                  />
                </div>
              </div>

              {/* Qué fotos incluir al abrir el chat */}
              <div className="pt-4 border-t border-slate-200/80">
                <div className="flex items-center gap-2 text-[#002147]">
                  <Camera
                    className="w-4 h-4 text-[#0C65A1] shrink-0"
                    aria-hidden="true"
                  />
                  <h3 className="text-xs sm:text-sm font-semibold">
                    Qué fotografías ayudan más al abrir el chat con Mimo
                  </h3>
                </div>
                <ol className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs text-slate-600 leading-relaxed">
                  {CHECKLIST_FOTOS_PIEL.map((paso, idx) => (
                    <li key={paso} className="flex items-start gap-2">
                      <span className="font-mono font-semibold text-[#0C65A1] shrink-0 tabular-nums">
                        0{idx + 1}.
                      </span>
                      <span>{paso}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackFormPrepared(SERVICIO_PIELES_DATA.url, 'quote_pieles');
                    trackWhatsAppClick(
                      SERVICIO_PIELES_DATA.url,
                      'service_detail_builder',
                      { service_id: 'pieles-y-cuero-builder' }
                    );
                  }}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm sm:text-base py-3 px-6 rounded-full transition-colors sm:whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Enviar consulta a Mimo por WhatsApp</span>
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
                    No se pudo copiar automáticamente en este navegador; pulsa «Enviar consulta a Mimo por WhatsApp» para abrir el chat directamente.
                  </p>
                )}
              </div>

              <p className="text-xs text-slate-600 leading-relaxed pt-3 border-t border-slate-200/80">
                <strong className="font-semibold text-[#002147]">
                  Garantía de valoración y privacidad:
                </strong>{' '}
                El presupuesto cerrado y plazo estimado se confirman tras revisar la prenda físicamente en resguardo (RD 1453/1987). Responsable de la consulta previa: {CONTACT_INFO.legalName} (NIF {CONTACT_INFO.cif}).{' '}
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

        {/* 8. PREGUNTAS FRECUENTES */}
        <section
          aria-labelledby="faq-pieles-heading"
          className="py-12 sm:py-16 lg:py-22 bg-[#FAF9F6] border-b border-slate-200/70"
        >
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8 sm:mb-10 space-y-1.5">
              <p className="text-xs sm:text-sm font-semibold text-[#0C65A1]">
                Dudas habituales antes de limpiar tu prenda
              </p>
              <h2
                id="faq-pieles-heading"
                className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.15] text-balance"
              >
                Preguntas frecuentes sobre limpieza de pieles y cuero en Vigo
              </h2>
            </div>

            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {SERVICIO_PIELES_DATA.preguntasFrecuentes.map((faq) => (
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

        {/* 9. ENLACES RELACIONADOS Y LLAMADA FINAL */}
        <section className="py-12 sm:py-16 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-6 space-y-1">
              <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.015em]">
                Otros servicios especializados de Tintorería Mimos en Vigo
              </h2>
              <p className="text-sm text-slate-600">
                Completa el cuidado de tus prendas con tintorería profesional, costura propia y recogida a domicilio:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
              {SERVICIO_PIELES_DATA.enlacesRelacionados.map((rel) => (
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
                      SERVICIO_PIELES_DATA.url,
                      'service_detail_footer',
                      { service_id: 'pieles-y-cuero' }
                    )
                  }
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors sm:whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Consultar prenda con Mimo</span>
                </a>
                <a
                  href={CONTACT_INFO.phoneHref}
                  onClick={() =>
                    trackPhoneClick(SERVICIO_PIELES_DATA.url, 'service_detail')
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
  );
};
