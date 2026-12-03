import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  MessageCircle,
  Phone,
  Sparkles,
} from 'lucide-react';
import { ARTICULOS_BLOG } from '../data/blogArticlesFull';
import { BLOG_FAQS_MAP } from '../data/servicePagesData';
import { CONTACT_INFO, TIENDAS_PROPIAS } from '../data/mimosData';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';
import { TextileCareSymbols } from './TextileCareSymbols';

interface BlogArticlePageProps {
  articuloSlug: string;
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const BlogArticlePage: React.FC<BlogArticlePageProps> = ({
  articuloSlug,
  onNavigate,
}) => {
  const [imgError, setImgError] = useState(false);
  React.useEffect(() => {
    setImgError(false);
  }, [articuloSlug]);

  const foundIndex = ARTICULOS_BLOG.findIndex((a) => a.slug === articuloSlug);
  const currentIndex = foundIndex >= 0 ? foundIndex : 0;
  const articulo = ARTICULOS_BLOG[currentIndex];
  const nextIndex = (currentIndex + 1) % ARTICULOS_BLOG.length;
  const otroArticulo = ARTICULOS_BLOG[nextIndex];
  const articlePath = articulo.url;

  return (
    <main id="main-content" tabIndex={-1} className="focus:outline-hidden bg-white border-b border-slate-200/70">
      {/* Cabecera editorial del artículo */}
      <header className="py-10 sm:py-14 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav aria-label="Migas de pan" className="mb-5">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-slate-600">
              <li>
                <a
                  href="/"
                  onClick={(e) => onNavigate('/', e)}
                  className="inline-flex items-center min-h-[44px] text-slate-600 hover:text-[#0C65A1] underline-offset-4 hover:underline font-medium transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li aria-hidden="true" className="text-slate-400">/</li>
              <li>
                <a
                  href="/blog"
                  onClick={(e) => onNavigate('/blog', e)}
                  className="inline-flex items-center min-h-[44px] text-slate-600 hover:text-[#0C65A1] underline-offset-4 hover:underline font-medium transition-colors"
                >
                  Guías y Consejos de Mimos
                </a>
              </li>
              <li aria-hidden="true" className="text-slate-400">/</li>
              <li className="text-[#0C65A1] font-semibold truncate max-w-xs sm:max-w-md">
                {articulo.titulo}
              </li>
            </ol>
          </nav>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-slate-600 mb-3">
            <span className="font-semibold text-[#0C65A1]">
              {articulo.categoria}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={articulo.fechaISO}>{articulo.fechaPublicacion}</time>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{articulo.tiempoLectura}</span>
            <span aria-hidden="true">·</span>
            <span>Por Tintorería Mimos Navia (Vigo)</span>
          </div>

          <h1 className="font-editorial-display text-3xl sm:text-4xl lg:text-[2.65rem] font-medium text-[#002147] tracking-[-0.02em] leading-[1.1] text-balance mb-5">
            {articulo.titulo}
          </h1>

          <p className="text-base sm:text-lg text-slate-600 leading-[1.65] max-w-3xl">
            {articulo.extracto}
          </p>
        </div>
      </header>

      <article className="py-10 sm:py-14 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Imagen principal */}
        <figure className="mb-10 rounded-2xl overflow-hidden border border-slate-200/80 bg-[#FAF9F6]">
          {!imgError ? (
            <img
              src={articulo.imagen}
              alt={articulo.imagenAlt}
              width={960}
              height={720}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full max-h-[480px] object-cover"
            />
          ) : (
            <div className="p-12 bg-[#F4F9FE] text-center text-[#002147] flex flex-col items-center justify-center">
              <Sparkles className="w-8 h-8 text-[#0C65A1] mb-2" aria-hidden="true" />
              <p className="font-semibold">{articulo.imagenAlt}</p>
            </div>
          )}
          <figcaption className="px-5 py-3 text-xs text-slate-600 bg-[#FAF9F6] border-t border-slate-200/80">
            {articulo.imagenAlt} · Guía elaborada por el equipo de Tintorería Mimos Navia en Vigo.
          </figcaption>
        </figure>

        {/* Cuerpo editorial del artículo */}
        <div className="space-y-8 text-base sm:text-[1.0625rem] text-slate-700 leading-[1.7]">
          <div className="space-y-4">
            {articulo.introduccion.map((p, idx) => (
              <p key={idx} className="max-w-[70ch]">
                {p}
              </p>
            ))}
          </div>

          {articulo.slug === 'guia-simbolos-etiquetas-ropa-significado' && (
            <TextileCareSymbols onNavigate={onNavigate} />
          )}

          {articulo.slug === 'ropa-afectada-humo-incendio-siniestro-hogar' && (
            <div className="p-5 sm:p-6 rounded-2xl border border-slate-200/80 bg-[#F4F9FE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                  Servicio técnico en Vigo · Inventario para aseguradoras
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#002147]">
                  ¿Necesitas recuperar tus prendas o preparar la hoja de inventario (PDF/Excel) para el seguro?
                </p>
              </div>
              <a
                href="/limpieza-incendios-siniestros-vigo"
                onClick={(e) => onNavigate('/limpieza-incendios-siniestros-vigo', e)}
                className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#0C65A1] hover:bg-[#002147] text-white font-semibold text-xs sm:text-sm px-5 py-2.5 rounded-full transition-colors whitespace-nowrap shrink-0"
              >
                <span>Ir a Recuperación de Siniestros</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}

          {articulo.secciones.map((sec) => (
            <section key={sec.h2} className="pt-4 space-y-4">
              <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.02em]">
                {sec.h2}
              </h2>

              {sec.parrafos.map((p, idx) => (
                <p key={idx} className="max-w-[70ch]">
                  {p}
                </p>
              ))}

              {sec.subsecciones && sec.subsecciones.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {sec.subsecciones.map((sub) => (
                    <div
                      key={sub.h3}
                      className="p-5 rounded-2xl border border-slate-200/80 bg-[#FAF9F6]"
                    >
                      <h3 className="text-base font-semibold text-[#002147] mb-2">
                        {sub.h3}
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {sub.texto}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {sec.puntosClave && sec.puntosClave.length > 0 && (
                <ul className="space-y-2.5 p-5 sm:p-6 rounded-2xl border border-slate-200/80 bg-[#F4F9FE] text-sm sm:text-base">
                  {sec.puntosClave.map((punto, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="font-semibold text-[#0C65A1] tabular-nums shrink-0"
                      >
                        {String(idx + 1).padStart(2, '0')}.
                      </span>
                      <span>{punto}</span>
                    </li>
                  ))}
                </ul>
              )}

              {sec.tabla && (
                <div className="my-6 overflow-x-auto rounded-2xl border border-slate-200/80 bg-white">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-xs sm:text-sm">
                    <thead className="bg-[#F4F9FE] text-[#002147] border-b border-slate-200">
                      <tr>
                        {sec.tabla.encabezados.map((enc, idx) => (
                          <th key={idx} scope="col" className="px-4 py-3 font-semibold">
                            {enc}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white text-slate-700">
                      {sec.tabla.filas.map((fila, rIdx) => (
                        <tr key={rIdx} className={rIdx % 2 === 1 ? 'bg-[#FAF9F6]' : ''}>
                          {fila.map((celda, cIdx) => (
                            <td key={cIdx} className="px-4 py-3 align-top leading-relaxed">
                              {cIdx === 0 ? <strong className="text-[#002147]">{celda}</strong> : celda}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {sec.tabla.pie && (
                    <div className="bg-[#FAF9F6] px-4 py-2.5 text-xs text-slate-600 border-t border-slate-200/80">
                      {sec.tabla.pie}
                    </div>
                  )}
                </div>
              )}

              {sec.destacado && (
                <div className="my-6 p-5 sm:p-6 rounded-2xl bg-[#F4F9FE] border border-slate-200/80">
                  <h3 className="text-sm sm:text-base font-semibold text-[#002147] mb-2">
                    {sec.destacado.titulo}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {sec.destacado.texto}
                  </p>
                </div>
              )}
            </section>
          ))}

          {/* Precaución profesional */}
          <div className="p-6 rounded-2xl border border-slate-200/80 bg-[#FAF9F6] text-sm sm:text-base text-slate-700">
            <h2 className="text-base font-semibold text-[#002147] mb-1.5">
              Recomendación profesional sobre el cuidado de tejidos
            </h2>
            <p className="leading-relaxed">{articulo.advertenciaProfesional}</p>
          </div>

          {/* Enlaces internos a servicios */}
          <section
            aria-label="Servicios de Mimos relacionados con este artículo"
            className="pt-4"
          >
            <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] mb-4">
              Servicios relacionados en Tintorería Mimos Vigo
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {articulo.enlacesInternos.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => onNavigate(link.href, e)}
                  className="p-5 rounded-2xl border border-slate-200/80 hover:border-[#0C65A1] bg-[#FAF9F6] transition-colors flex flex-col justify-between group min-h-[44px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="font-semibold text-[#002147] group-hover:text-[#0C65A1] transition-colors">
                        {link.texto}
                      </span>
                      <ArrowUpRight className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {link.descripcion}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </section>

          {BLOG_FAQS_MAP[articulo.slug] && BLOG_FAQS_MAP[articulo.slug].length > 0 && (
            <section aria-labelledby="blog-faqs-heading" className="pt-4 space-y-3">
              <h2
                id="blog-faqs-heading"
                className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]"
              >
                Preguntas frecuentes sobre esta guía
              </h2>
              <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
                {BLOG_FAQS_MAP[articulo.slug].map((faq, idx) => (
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
                    <p className="mt-2 pl-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {faq.respuesta}
                    </p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* Bloque final CTA con analítica GA4 */}
          <section
            aria-label="Consulta por WhatsApp"
            className="mt-10 p-6 sm:p-8 rounded-2xl bg-[#F4F9FE] border border-slate-200/80"
          >
            <h2 className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] mb-2">
              ¿Necesitas consultar el cuidado o el precio de una prenda con Mimo?
            </h2>
            <p className="text-sm sm:text-base text-slate-700 mb-6 max-w-2xl leading-relaxed">
              Escríbenos por WhatsApp indicando el tejido o la prenda y nuestro equipo te orientará con rapidez. También puedes acercarte a nuestras {TIENDAS_PROPIAS.length} tiendas propias en Vigo o a nuestros puntos colaboradores.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <a
                href={articulo.whatsappCtaUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackWhatsAppClick(articlePath, 'page_content', { service_id: articulo.slug })
                }
                className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm sm:text-base px-6 py-3 rounded-full transition-colors text-center sm:whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Consultar con Mimo por WhatsApp</span>
              </a>

              <a
                href={CONTACT_INFO.phoneHref}
                onClick={() => trackPhoneClick(articlePath, 'page_content')}
                className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-white border border-[#002147] hover:bg-[#002147] text-[#002147] hover:text-white font-semibold text-sm sm:text-base px-5 py-3 rounded-full transition-colors text-center sm:whitespace-nowrap shrink-0 group tabular-nums"
              >
                <Phone className="w-4 h-4 text-[#0C65A1] group-hover:text-white shrink-0" aria-hidden="true" />
                <span>Llamar al {CONTACT_INFO.phoneDisplay}</span>
              </a>
            </div>
          </section>
        </div>

        {/* Navegación inferior del artículo */}
        <footer className="mt-12 pt-8 border-t border-slate-200/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <a
            href="/blog"
            onClick={(e) => onNavigate('/blog', e)}
            className="inline-flex items-center gap-2 min-h-[44px] text-sm font-semibold text-[#002147] hover:text-[#0C65A1] transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Volver a las guías del blog</span>
          </a>

          {otroArticulo && (
            <div className="text-left sm:text-right max-w-md">
              <p className="text-xs text-slate-500 mb-0.5">
                Siguiente guía recomendada:
              </p>
              <a
                href={otroArticulo.url}
                onClick={(e) => onNavigate(otroArticulo.url, e)}
                className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-semibold text-[#002147] hover:text-[#0C65A1] hover:underline text-left sm:text-right"
              >
                <span>{otroArticulo.titulo}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          )}
        </footer>
      </article>
    </main>
  );
};
