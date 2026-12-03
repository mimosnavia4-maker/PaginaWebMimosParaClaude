import React, { useMemo, useState } from 'react';
import { ArrowRight, MessageCircle, Sparkles } from 'lucide-react';
import { ARTICULOS_BLOG_RESUMEN, CONTACT_INFO } from '../data/mimosData';
import { trackWhatsAppClick } from '../utils/analytics';
import { PageHeroLight } from './PageHeroLight';

interface BlogSectionProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  isPage?: boolean;
}

type BlogFilterId = 'todas' | 'prendas' | 'hogar' | 'empresas';

const CATEGORY_TO_GROUP: Record<string, Exclude<BlogFilterId, 'todas'>> = {
  'Cuidado de prendas delicadas': 'prendas',
  'Etiquetado textil y cuidado de prendas': 'prendas',
  'Colada y cuidado de ropa': 'prendas',
  'Costura y Arreglos de Ropa': 'prendas',
  'Ropa de cama y hogar': 'hogar',
  'Siniestros del Hogar y Restauración Textil': 'hogar',
  'Hogar, Colchones y Tapicerías': 'hogar',
  'Alojamientos turísticos y limpieza': 'empresas',
  'Emprendimiento y sector': 'empresas',
  'Alojamientos Turísticos y Anfitriones': 'empresas',
  'Comunidades y Mantenimiento': 'empresas',
  'Empresas y Espacios Comerciales': 'empresas',
};

export const BlogSection: React.FC<BlogSectionProps> = ({ onNavigate, isPage = false }) => {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});
  const [filtroActivo, setFiltroActivo] = useState<BlogFilterId>('todas');

  const filtros = useMemo(() => {
    const counts = {
      prendas: 0,
      hogar: 0,
      empresas: 0,
    };
    ARTICULOS_BLOG_RESUMEN.forEach((art) => {
      const group = CATEGORY_TO_GROUP[art.categoria] ?? 'prendas';
      counts[group] += 1;
    });

    return [
      { id: 'todas' as const, label: 'Todas', count: ARTICULOS_BLOG_RESUMEN.length },
      { id: 'prendas' as const, label: 'Prendas y manchas', count: counts.prendas },
      { id: 'hogar' as const, label: 'Hogar y siniestros', count: counts.hogar },
      { id: 'empresas' as const, label: 'Empresas y alojamientos', count: counts.empresas },
    ];
  }, []);

  const articulosFiltrados = useMemo(() => {
    if (filtroActivo === 'todas') return ARTICULOS_BLOG_RESUMEN;
    return ARTICULOS_BLOG_RESUMEN.filter(
      (art) => (CATEGORY_TO_GROUP[art.categoria] ?? 'prendas') === filtroActivo
    );
  }, [filtroActivo]);

  return (
    <div id="blog" className="bg-white border-b border-slate-200/70">
      {isPage && (
        <PageHeroLight
          editorial
          breadcrumbs={[
            { label: 'Inicio', href: '/' },
            { label: 'Guías y consejos de Mimos' },
          ]}
          onNavigate={onNavigate}
          kicker="Guías de cuidado textil · Blog de Mimos"
          title="Guías prácticas para conservar tus prendas, textiles del hogar y alojamientos"
          description="Consejos de expertos para el cuidado textil: manchas difíciles, edredones de plumas, símbolos de lavado, ventajas de externalizar la colada de casa y gestión de alojamientos turísticos."
          whatsappHref={CONTACT_INFO.whatsappBlogHelpHref}
          whatsappLabel="Consultar prenda con Mimo"
          onWhatsAppClick={() => trackWhatsAppClick('/blog', 'hero')}
          secondaryAction={{
            label: `Ver las ${ARTICULOS_BLOG_RESUMEN.length} guías`,
            href: '#articulos-blog',
          }}
        />
      )}

      <section
        id="articulos-blog"
        aria-labelledby="consejos-heading"
        className="py-12 sm:py-16 lg:py-20 bg-white border-b border-slate-200/70"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {!isPage ? (
            <div className="max-w-3xl mb-10">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1] mb-2">
                Guías de cuidado textil · Blog de Mimos
              </p>
              <h2
                id="consejos-heading"
                className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] mb-3 text-balance"
              >
                Guías prácticas para conservar tus prendas, textiles del hogar y alojamientos
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
                Consejos de expertos para el cuidado textil: manchas difíciles, edredones de plumas, símbolos de lavado, ventajas de externalizar la colada de casa y gestión de alojamientos turísticos.
              </p>
            </div>
          ) : (
            <div className="mb-8 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200/80">
                <div>
                  <h2
                    id="consejos-heading"
                    className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em]"
                  >
                    Todas nuestras guías y artículos prácticos
                  </h2>
                  <p className="text-sm text-slate-600 mt-1">
                    Elaboradas por el equipo de Tintorería Mimos en Vigo para cuidar ropa, hogar, empresas y apartamentos turísticos.
                  </p>
                </div>
                <span className="text-xs font-semibold text-slate-500 tabular-nums shrink-0">
                  Mostrando {articulosFiltrados.length} de {ARTICULOS_BLOG_RESUMEN.length} guías
                </span>
              </div>

              {/* Filtros rápidos por temática */}
              <div
                role="group"
                aria-label="Filtrar guías por categoría"
                className="flex flex-wrap gap-2"
              >
                {filtros.map((filtro) => {
                  const active = filtroActivo === filtro.id;
                  return (
                    <button
                      key={filtro.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFiltroActivo(filtro.id)}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-colors cursor-pointer tabular-nums ${
                        active
                          ? 'bg-[#0C65A1] text-white'
                          : 'bg-[#FAF9F6] text-[#002147] border border-slate-200/90 hover:border-[#0C65A1]'
                      }`}
                    >
                      <span>{filtro.label}</span>
                      <span className={active ? 'text-white/80' : 'text-slate-500'}>
                        ({filtro.count})
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Guías y artículos del Blog */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articulosFiltrados.map((articulo) => (
              <article
                key={articulo.slug}
                className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] overflow-hidden flex flex-col justify-between transition-colors hover:border-[#0C65A1]"
              >
                <div>
                  <a
                    href={articulo.url}
                    onClick={(e) => onNavigate(articulo.url, e)}
                    className="block aspect-[4/3] overflow-hidden bg-[#F4F9FE] border-b border-slate-200/70"
                  >
                    {!imgErrors[articulo.slug] ? (
                      <img
                        src={articulo.imagen}
                        alt={articulo.imagenAlt}
                        width={800}
                        height={600}
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setImgErrors((prev) => ({ ...prev, [articulo.slug]: true }))
                        }
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-[#F4F9FE] flex flex-col items-center justify-center p-6 text-center text-[#002147]">
                        <Sparkles className="w-8 h-8 text-[#0C65A1] mb-2" aria-hidden="true" />
                        <span className="text-base font-semibold leading-snug">{articulo.titulo}</span>
                      </div>
                    )}
                  </a>

                  <div className="p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 mb-2.5">
                      <span className="font-semibold text-[#0C65A1]">
                        {articulo.categoria}
                      </span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={articulo.fechaISO}>{articulo.fechaPublicacion}</time>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{articulo.tiempoLectura}</span>
                    </div>

                    <h3 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147] mb-2 leading-snug">
                      <a
                        href={articulo.url}
                        onClick={(e) => onNavigate(articulo.url, e)}
                        className="hover:text-[#0C65A1] transition-colors"
                      >
                        {articulo.titulo}
                      </a>
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed">
                      {articulo.extracto}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-slate-200/80 bg-white">
                  <a
                    href={articulo.url}
                    onClick={(e) => onNavigate(articulo.url, e)}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-[#0C65A1] hover:bg-[#002147] text-white font-semibold text-xs sm:text-sm px-4 py-2 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Leer guía</span>
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>

                  <a
                    href={articulo.whatsappCtaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick('/blog', 'page_content', { service_id: articulo.slug })
                    }
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-xs px-4 py-2 rounded-full transition-colors whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Consultar</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre CTA editorial */}
      <section aria-label="Consulta directa sobre prendas" className="py-12 sm:py-16 bg-[#FAF9F6]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-6 sm:p-8 rounded-2xl border border-slate-200/80 bg-[#F4F9FE] flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                Asesoramiento textil sin compromiso
              </p>
              <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]">
                ¿Tienes dudas con una mancha o una prenda delicada antes de lavarla en casa?
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                Escríbenos por WhatsApp indicando el tejido o el problema y nuestro equipo de Vigo te orientará antes de intervenir sobre la prenda.
              </p>
            </div>
            <a
              href={CONTACT_INFO.whatsappBlogHelpHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('/blog', 'page_content')}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Consultar prenda con Mimo</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
