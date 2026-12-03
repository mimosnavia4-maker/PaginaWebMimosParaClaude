import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Car,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Handshake,
  HelpCircle,
  Info,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Scissors,
  Store,
  Truck,
} from 'lucide-react';
import { ZONAS_SEO_LOCAL } from '../data/zonasSeoData';
import {
  CONTACT_INFO,
  PuntoRegistro,
  REGISTROS_PUNTOS,
  buildGoogleMapsUrl,
  buildMimoWhatsAppUrl,
  derivarEtiquetasServicios,
} from '../data/mimosData';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';
import { PuntoTelasMasPage } from './PuntoTelasMasPage';
import { PuntoGondomarPage } from './PuntoGondomarPage';
import { PuntoRedondelaPage } from './PuntoRedondelaPage';
import { PuntoArregla2Page } from './PuntoArregla2Page';
import { PageHeroLight } from './PageHeroLight';

interface LocalZonePageProps {
  zonaSlug: string;
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const SHEET_ROUTE_BY_ID: Record<string, { href: string; label: string }> = {
  'as-teixugueiras': {
    href: '/tienda-mimos-navia-vigo',
    label: 'Ver ficha completa',
  },
  'gregorio-espino': {
    href: '/tienda-mimos-gregorio-espino-vigo',
    label: 'Ver ficha completa',
  },
  'rua-venezuela': {
    href: '/tienda-mimos-venezuela-vigo',
    label: 'Ver ficha completa',
  },
  'punto-vigo-dpasso': {
    href: '/punto-mimos-dpasso-vigo',
    label: "Ver ficha de D'Passo",
  },
};

export const LocalZonePage: React.FC<LocalZonePageProps> = ({ zonaSlug, onNavigate }) => {
  const zona = ZONAS_SEO_LOCAL.find((z) => z.slug === zonaSlug) ?? ZONAS_SEO_LOCAL[0];

  if (zona.slug === 'o-porrino') {
    return <PuntoTelasMasPage onNavigate={onNavigate} />;
  }

  if (zona.slug === 'gondomar') {
    return <PuntoGondomarPage onNavigate={onNavigate} />;
  }

  if (zona.slug === 'redondela') {
    return <PuntoRedondelaPage onNavigate={onNavigate} />;
  }

  if (zona.slug === 'ponteareas') {
    return <PuntoArregla2Page onNavigate={onNavigate} />;
  }

  const puntosDeEstaZona = REGISTROS_PUNTOS.filter(
    (p) => p.localidad.toLowerCase() === zona.localidad.toLowerCase()
  );

  const tiendasPropiasZona = puntosDeEstaZona.filter((p) => p.tipo === 'tienda');
  const puntosColaboradoresZona = puntosDeEstaZona.filter((p) => p.tipo === 'punto');
  const otrasZonas = ZONAS_SEO_LOCAL.filter((z) => z.slug !== zona.slug);

  const renderEstablecimientoZona = (punto: PuntoRegistro) => {
    const mapsHref = buildGoogleMapsUrl(punto);
    const tieneCostura = punto.servicios_confirmados.includes('costura_arreglos');
    const sheetInfo = SHEET_ROUTE_BY_ID[punto.id];
    const serviciosEtiquetas = derivarEtiquetasServicios(punto.servicios_confirmados);
    const zonaBarrio =
      punto.id === 'gregorio-espino'
        ? 'O Calvario · Vigo'
        : punto.id === 'as-teixugueiras'
          ? 'Navia · Vigo'
          : punto.id === 'rua-venezuela'
            ? 'Centro · Santiago de Vigo'
            : punto.localidad;

    const costuraResumen =
      punto.id === 'as-teixugueiras'
        ? 'Recepción de arreglos para nuestros talleres de Vigo'
        : punto.tipo === 'tienda'
          ? 'Taller propio de costura y arreglos in situ'
          : 'Costura y arreglos confirmados en este punto';

    return (
      <article
        key={punto.id}
        className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] overflow-hidden flex flex-col justify-between"
      >
        <div>
          {punto.foto && (
            <div className="aspect-[16/9] w-full overflow-hidden bg-[#F4F9FE] border-b border-slate-200/70">
              <img
                src={punto.foto}
                alt={`Fachada de ${punto.nombre_mostrado}`}
                width={1200}
                height={670}
                className="w-full h-full object-cover"
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
              />
            </div>
          )}

          <div className="p-5 sm:p-6 pb-0 space-y-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C65A1]">
                  {punto.tipo === 'tienda' ? (
                    <>
                      <Store className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Tienda propia Mimos</span>
                    </>
                  ) : (
                    <>
                      <Handshake className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>Punto colaborador Mimos</span>
                    </>
                  )}
                </span>
                <span className="text-xs text-slate-500">{zonaBarrio}</span>
              </div>

              <h4 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147] leading-snug">
                {punto.nombre_mostrado}
              </h4>

              {punto.tipo === 'punto' && (
                <p className="text-xs text-slate-600">
                  Comercio colaborador: <strong className="text-[#002147]">{punto.nombre_comercio}</strong>
                </p>
              )}
            </div>

            <dl className="space-y-2 text-xs sm:text-[13px] text-slate-700">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Dirección</dt>
                  <dd className="font-semibold text-[#002147]">
                    {punto.direccion}, {punto.codigo_postal} {punto.localidad}
                  </dd>
                  {punto.referencia_local && (
                    <dd className="text-xs text-slate-600 mt-0.5">{punto.referencia_local}</dd>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="sr-only">Horario de atención</dt>
                  <dd className="text-slate-700">{punto.horario.resumen}</dd>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-2">
                  <dt className="sr-only">Teléfono</dt>
                  <dd>
                    <a
                      href={`tel:+34${punto.telefono}`}
                      onClick={() =>
                        trackPhoneClick(zona.url, 'point_card', { store_id: punto.id })
                      }
                      className="inline-flex items-center min-h-[44px] font-semibold text-[#0C65A1] hover:underline tabular-nums"
                    >
                      {punto.telefonos_mostrados}
                    </a>
                  </dd>
                </div>
              </div>

              {punto.aparcamiento && (
                <div className="flex items-start gap-2">
                  <Car className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <dt className="sr-only">Aparcamiento</dt>
                    <dd className="text-xs text-slate-600">{punto.aparcamiento}</dd>
                  </div>
                </div>
              )}
            </dl>

            <div className="p-4 rounded-2xl bg-white border border-slate-200/80 space-y-2.5">
              <div className="flex items-start gap-2 text-xs text-slate-700">
                <CheckCircle2
                  className="w-4 h-4 text-[#13733B] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#002147]">
                    {serviciosEtiquetas.length} áreas disponibles:
                  </strong>{' '}
                  {serviciosEtiquetas.slice(0, 4).join(' · ')}
                  {serviciosEtiquetas.length > 4 ? ' y más en ficha.' : '.'}
                </span>
              </div>

              {tieneCostura && (
                <div className="pt-2.5 border-t border-slate-200/70 space-y-1">
                  <p className="text-xs font-semibold text-[#13733B] flex items-center gap-1.5">
                    <Scissors className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{costuraResumen}</span>
                  </p>
                  <a
                    href="/arreglos-de-ropa-vigo"
                    onClick={(e) => onNavigate('/arreglos-de-ropa-vigo', e)}
                    className="inline-flex items-center gap-1 min-h-[44px] text-xs font-semibold text-[#0C65A1] hover:underline"
                  >
                    <span>Ver servicios de costura y arreglos</span>
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="px-5 sm:px-6 pb-5 pt-4 mt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-2.5">
          {sheetInfo && (
            <a
              href={sheetInfo.href}
              onClick={(e) => onNavigate(sheetInfo.href, e)}
              className="flex-1 min-w-[160px] inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-[#0C65A1] hover:bg-[#002147] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full transition-colors text-center"
            >
              <Store className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{sheetInfo.label}</span>
            </a>
          )}

          <a
            href={buildMimoWhatsAppUrl(
              `Hola, Mimo. Quiero hacer una consulta sobre vuestro punto en ${punto.direccion} (${punto.localidad})`
            )}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick(zona.url, 'point_card', { store_id: punto.id })}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-[#13733B] hover:bg-[#0F5C2F] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-full transition-colors"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <a
            href={mapsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-white border border-slate-300 hover:border-[#002147] text-[#002147] text-xs sm:text-sm font-medium px-4 py-2.5 rounded-full transition-colors"
          >
            <Navigation className="w-3.5 h-3.5 text-[#0C65A1] shrink-0" aria-hidden="true" />
            <span>Mapa</span>
            <ExternalLink className="w-3 h-3 text-slate-500 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </article>
    );
  };

  return (
    <main id="main-content" tabIndex={-1} className="focus:outline-hidden bg-white border-b border-slate-200/70">
      <PageHeroLight
        editorial
        breadcrumbs={[
          { label: 'Inicio', href: '/' },
          { label: 'Tiendas y Puntos Mimos', href: '/puntos-mimos' },
          { label: zona.localidad },
        ]}
        onNavigate={onNavigate}
        kicker={`${zona.localidad} · ${zona.comarca} · CP ${zona.codigosPostales}`}
        title={zona.h1}
        description={zona.subtitulo}
        whatsappHref={zona.whatsappUrl}
        whatsappLabel={`Consultar con Mimo (${zona.localidad})`}
        onWhatsAppClick={() => trackWhatsAppClick(zona.url, 'hero')}
        secondaryAction={{
          label: `Central Mimos: ${CONTACT_INFO.phoneDisplay}`,
          href: CONTACT_INFO.phoneHref,
          icon: <Phone className="w-4 h-4 text-[#0C65A1]" aria-hidden="true" />,
          isInternalRoute: false,
          onClick: () => trackPhoneClick(zona.url, 'hero'),
        }}
      />

      {/* Fichas resumidas de establecimientos o cobertura a domicilio */}
      <section className="py-12 lg:py-16 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8 sm:mb-10">
            <h2 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] mb-3">
              Dónde entregar y recoger tus prendas en {zona.localidad}
            </h2>
            {zona.explicacionEspecificaZona.map((parrafo, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-base text-slate-600 leading-[1.65] mb-3 last:mb-0"
              >
                {parrafo}
              </p>
            ))}
          </div>

          {tiendasPropiasZona.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center gap-2.5 mb-5">
                <Store className="w-5 h-5 text-[#0C65A1] shrink-0" aria-hidden="true" />
                <h3 className="font-editorial-display text-xl font-medium text-[#002147]">
                  Tiendas propias de Tintorería Mimos en {zona.localidad} ({tiendasPropiasZona.length})
                </h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tiendasPropiasZona.map(renderEstablecimientoZona)}
              </div>
            </div>
          )}

          {puntosColaboradoresZona.length > 0 && (
            <div>
              <div className="flex items-center gap-2.5 mb-5">
                <Handshake className="w-5 h-5 text-[#0C65A1] shrink-0" aria-hidden="true" />
                <h3 className="font-editorial-display text-xl font-medium text-[#002147]">
                  {puntosColaboradoresZona.length === 1
                    ? `Establecimiento colaborador en ${zona.localidad} (1)`
                    : `Establecimientos colaboradores en ${zona.localidad} (${puntosColaboradoresZona.length})`}
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {puntosColaboradoresZona.map(renderEstablecimientoZona)}
              </div>

              {zona.slug === 'vigo' && (
                <div className="mt-8 rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 max-w-2xl">
                    <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                      Municipios limítrofes sin tienda física
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      ¿Vives en <strong>Mos</strong> o en <strong>Nigrán</strong>? Allí atendemos mediante ruta de recogida a domicilio o en nuestras tiendas propias y puntos colaboradores cercanos.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2.5 shrink-0">
                    <a
                      href="/zonas/mos"
                      onClick={(e) => onNavigate('/zonas/mos', e)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-white border border-slate-300 hover:border-[#002147] text-xs font-semibold text-[#002147] transition-colors"
                    >
                      <span>Servicio en Mos</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#0C65A1]" aria-hidden="true" />
                    </a>
                    <a
                      href="/zonas/nigran"
                      onClick={(e) => onNavigate('/zonas/nigran', e)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-white border border-slate-300 hover:border-[#002147] text-xs font-semibold text-[#002147] transition-colors"
                    >
                      <span>Servicio en Nigrán</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 text-[#0C65A1]" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              )}
            </div>
          )}

          {tiendasPropiasZona.length === 0 && puntosColaboradoresZona.length === 0 && (
            <div className="space-y-8">
              <div className="rounded-2xl border border-slate-200/80 bg-[#F4F9FE] p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-3 max-w-3xl">
                    <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#0C65A1]">
                      <Info className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Sin tienda propia ni punto colaborador físico en {zona.localidad}</span>
                    </p>
                    <h3 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]">
                      Cobertura en {zona.localidad} mediante recogida y entrega a domicilio
                    </h3>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Para ser completamente transparentes: actualmente no contamos con establecimiento físico ni comercio colaborador en {zona.localidad}. Atendemos el municipio mediante{' '}
                      <strong>recogida y entrega a domicilio</strong> (sujeta a ruta periódica e importe mínimo de pedido), además de limpieza de sofás y tapicerías in situ y desmontaje de cortinas.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
                    <a
                      href={zona.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => trackWhatsAppClick(zona.url, 'pickup_section')}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Consultar ruta con Mimo</span>
                    </a>
                    <a
                      href="/recogida-a-domicilio"
                      onClick={(e) => onNavigate('/recogida-a-domicilio', e)}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap"
                    >
                      <Truck className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                      <span>Condiciones recogida a domicilio</span>
                    </a>
                  </div>
                </div>
              </div>

              {zona.opcionesCercanas && zona.opcionesCercanas.length > 0 && (
                <div>
                  <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147] mb-4">
                    Puntos físicos más cercanos a {zona.localidad} (sin importe mínimo)
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                    {zona.opcionesCercanas.map((op) => (
                      <a
                        key={op.href}
                        href={op.href}
                        onClick={(e) => onNavigate(op.href, e)}
                        className="rounded-2xl border border-slate-200/80 hover:border-[#0C65A1] bg-[#FAF9F6] p-5 sm:p-6 flex flex-col justify-between gap-4 transition-colors group"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C65A1]">
                              <Store className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                              <span>Punto físico cercano</span>
                            </span>
                            <ArrowUpRight className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                          </div>
                          <h4 className="font-editorial-display text-base sm:text-lg font-medium text-[#002147] group-hover:text-[#0C65A1] transition-colors">
                            {op.nombre}
                          </h4>
                          <p className="text-xs font-semibold text-slate-700">{op.direccion}</p>
                          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {op.detalle}
                          </p>
                        </div>
                        <span className="text-xs font-semibold text-[#0C65A1] group-hover:underline">
                          Ver ficha de ubicación y horarios →
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Pasos operativos de la localidad */}
      <section className="py-12 lg:py-16 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] mb-8">
            Cómo funciona la entrega y recogida en {zona.localidad}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {zona.pasosEntregaRecogida.map((p) => (
              <div
                key={p.paso}
                className="rounded-2xl border border-slate-200/80 bg-white p-6 space-y-2"
              >
                <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                  Paso {p.paso}
                </span>
                <h3 className="font-editorial-display text-lg font-medium text-[#002147]">
                  {p.titulo}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.detalle}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Preguntas frecuentes + siniestros + navegación local */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1] inline-flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4" aria-hidden="true" />
              <span>Respuestas claras</span>
            </p>
            <h2 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em]">
              Preguntas frecuentes sobre el servicio en {zona.localidad}
            </h2>

            <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
              {zona.preguntasFrecuentes.map((faq, idx) => (
                <details key={faq.pregunta} className="group py-3 sm:py-4">
                  <summary className="w-full min-h-[44px] py-1.5 flex items-center justify-between text-left gap-4 font-semibold text-sm sm:text-base text-[#002147] hover:text-[#0C65A1] transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start gap-2.5">
                      <span className="text-[#0C65A1] font-semibold tabular-nums">
                        {idx + 1}.
                      </span>
                      <span>{faq.pregunta}</span>
                    </span>
                    <ChevronDown
                      className="w-4 h-4 text-slate-500 group-open:rotate-180 group-open:text-[#0C65A1] transition-transform shrink-0"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="mt-2 pl-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <p>{faq.respuesta}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-[#F4F9FE] p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                Urgencias textiles en {zona.localidad} y comarca
              </p>
              <p className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                ¿Has sufrido un incendio, humareda o fuga de agua en casa o en tu local?
              </p>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Preparamos triaje técnico con prueba de viabilidad previa, inventario detallado y factura oficial con CIF para tu seguro.
              </p>
            </div>
            <a
              href="/limpieza-incendios-siniestros-vigo"
              onClick={(e) => onNavigate('/limpieza-incendios-siniestros-vigo', e)}
              className="inline-flex items-center justify-center gap-1.5 min-h-[48px] bg-[#0C65A1] hover:bg-[#002147] text-white font-semibold text-xs sm:text-sm px-5 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
            >
              <span>Recuperación tras incendios y siniestros</span>
              <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          <div className="pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <a
              href="/puntos-mimos"
              onClick={(e) => onNavigate('/puntos-mimos', e)}
              className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#002147] hover:text-[#0C65A1] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Volver al buscador de tiendas y puntos Mimos</span>
            </a>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500">Otras localidades:</span>
              {otrasZonas.map((z) => (
                <a
                  key={z.slug}
                  href={z.url}
                  onClick={(e) => onNavigate(z.url, e)}
                  className="inline-flex items-center min-h-[44px] px-3.5 py-1.5 rounded-full border border-slate-300 bg-white text-xs font-medium text-[#002147] hover:border-[#0C65A1] hover:text-[#0C65A1] transition-colors"
                >
                  {z.localidad}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
