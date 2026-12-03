import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Copy,
  FileText,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Store,
  TrendingUp,
  Truck,
  Users,
} from 'lucide-react';
import {
  CONTACT_INFO,
  PUNTOS_COLABORADORES,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import {
  trackFormPrepared,
  trackPhoneClick,
  trackWhatsAppClick,
} from '../utils/analytics';
import { PageHeroLight } from './PageHeroLight';

interface PuntoColaboradorPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

const COLLABORATOR_SHEET_HREF: Record<string, string> = {
  'punto-vigo-dpasso': '/punto-mimos-dpasso-vigo',
  'punto-redondela': '/zonas/redondela',
  'punto-gondomar': '/zonas/gondomar',
  'punto-ponteareas': '/zonas/ponteareas',
  'punto-o-porrino': '/zonas/o-porrino',
};

export const PuntoColaboradorPage: React.FC<PuntoColaboradorPageProps> = ({
  onNavigate,
}) => {
  const [nombreComercio, setNombreComercio] = useState('');
  const [personaContacto, setPersonaContacto] = useState('');
  const [tipoNegocio, setTipoNegocio] = useState('Tienda de arreglos de ropa / Modistería');
  const [localidad, setLocalidad] = useState('Vigo');
  const [direccion, setDireccion] = useState('');
  const [telefono, setTelefono] = useState('');
  const [observaciones, setObservaciones] = useState('');
  const [aceptoPrivacidad, setAceptoPrivacidad] = useState(false);
  const [errorPrivacidad, setErrorPrivacidad] = useState('');
  const [solicitudPreparada, setSolicitudPreparada] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const preparedActionsRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (solicitudPreparada && preparedActionsRef.current) {
      preparedActionsRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [solicitudPreparada]);

  const buildCollaboratorWhatsAppMessage = () => {
    const lines = [
      'Hola, Mimo. Quiero solicitar información para ser Punto Colaborador de Tintorería Mimos.',
      `Nombre del comercio: ${nombreComercio.trim() || 'Pendiente de indicar'}`,
      `Persona de contacto: ${personaContacto.trim() || 'Pendiente de indicar'}`,
      `Tipo de negocio: ${tipoNegocio}`,
      `Localidad: ${localidad}`,
    ];
    if (direccion.trim()) {
      lines.push(`Dirección / Zona: ${direccion.trim()}`);
    }
    if (telefono.trim()) {
      lines.push(`Teléfono de contacto: ${telefono.trim()}`);
    }
    if (observaciones.trim()) {
      lines.push(`Detalles o dudas adicionales: ${observaciones.trim()}`);
    }
    lines.push('¿Cuándo podríamos agendar una visita o llamada informativa para conocer los márgenes y operativa?');
    return lines.join('\n');
  };

  const whatsappUrl = buildMimoWhatsAppUrl(buildCollaboratorWhatsAppMessage());
  const collaboratorMailtoHref = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
    `Solicitud Punto Colaborador - ${nombreComercio.trim() || 'Nuevo comercio'}`
  )}&body=${encodeURIComponent(buildCollaboratorWhatsAppMessage())}`;

  const handleCopyMessage = async () => {
    const text = buildCollaboratorWhatsAppMessage();
    setCopyError(false);

    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
        return;
      } catch {
        // Fallback manual por si el iframe bloquea navigator.clipboard
      }
    }

    if (typeof document !== 'undefined') {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) {
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
          return;
        }
      } catch {
        document.body.removeChild(textarea);
      }
    }

    setCopyError(true);
  };

  const faqs = [
    {
      pregunta: '¿Tengo que realizar alguna inversión o pagar cuotas de entrada?',
      respuesta:
        'No. No tienes que comprar maquinaria ni pagar licencias ni cuotas mensuales. Mimos aporta el respaldo técnico, el transporte y la operativa de resguardos. Tú solo aportas tu mostrador y recibes el margen acordado.',
    },
    {
      pregunta: '¿Cuánto tiempo me quitará atender a un cliente de tintorería?',
      respuesta:
        'Apenas unos instantes. El depósito y recogida se realiza mediante resguardos oficiales numerados donde se anotan las prendas recibidas de forma rápida y sencilla, sin entorpecer la atención de tu negocio principal.',
    },
    {
      pregunta: '¿En qué zonas o localidades puedo solicitar ser colaborador?',
      respuesta:
        'Buscamos activamente comercios en Vigo (todos sus barrios) y en los municipios de su entorno: Val Miñor (Gondomar, Nigrán, Baiona), O Morrazo (Cangas, Moaña), comarcas de O Condado, A Louriña y Baixo Miño (O Porriño, Mos, Redondela, Ponteareas, Salceda, Tui). Si tu negocio está en otra localidad cercana, consúltanos igualmente: analizamos cada propuesta de forma individual.',
    },
    {
      pregunta: '¿Cómo se liquidan las comisiones?',
      respuesta:
        'De forma mensual y totalmente transparente. Cada pedido queda registrado mediante resguardo oficial numerado, por lo que dispones de un desglose claro de los servicios gestionados y del margen de comisión acordado.',
    },
  ];

  return (
    <main id="main-content" tabIndex={-1} className="focus:outline-hidden bg-white text-slate-900 flex-1">
      {/* Hero Editorial Comercial */}
      <PageHeroLight
        editorial
        breadcrumbs={[
          { label: 'Inicio', href: '/' },
          { label: 'Puntos Mimos', href: '/puntos-mimos' },
          { label: 'Sé Punto Colaborador' },
        ]}
        onNavigate={onNavigate}
        kicker="Alianza Comercial · Sin Inversión · Sin Riesgo"
        title="Suma un servicio de tintorería y lavandería a tu comercio sin inversión"
        description="Obtén un margen acordado por cada pedido, atrae nuevos clientes que visitarán tu local dos veces y despreocúpate de la logística: en Tintorería Mimos aportamos las rutas periódicas, los resguardos oficiales y el tratamiento profesional en nuestras instalaciones centrales en Vigo."
        whatsappHref={whatsappUrl}
        whatsappLabel="Quiero ser punto colaborador"
        onWhatsAppClick={() => trackWhatsAppClick('/se-punto-colaborador', 'hero')}
        secondaryAction={{
          label: `Llamar al ${CONTACT_INFO.phoneDisplay}`,
          href: CONTACT_INFO.phoneHref,
          icon: <Phone className="w-4 h-4 text-[#0C65A1]" aria-hidden="true" />,
          isInternalRoute: false,
          onClick: () => trackPhoneClick('/se-punto-colaborador', 'hero'),
        }}
        image={{
          src: '/images/navia/mostrador-recepcion-mimos-navia-vigo.webp',
          alt: 'Mostrador de Tintorería Mimos en Navia, Vigo, con prendas embolsadas y zona de taller profesional al fondo',
          caption: 'Respaldo real desde nuestra central en Navia: rutas logísticas periódicas, resguardos numerados y tratamiento artesanal e industrial.',
          fallbackTitle: 'Respaldo central en Navia',
          fallbackSubtitle: 'Alianza comercial con Tintorería Mimos Vigo',
        }}
        extraContent={
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-slate-200/80 text-xs text-slate-700 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#13733B] shrink-0" aria-hidden="true" />
              <span>Margen de comisión acordado</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#13733B] shrink-0" aria-hidden="true" />
              <span>Resguardos oficiales incluidos</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#13733B] shrink-0" aria-hidden="true" />
              <span>Logística periódica en tu local</span>
            </div>
          </div>
        }
      />

      {/* Los 4 Grandes Beneficios para el Comercio */}
      <section className="py-14 lg:py-18 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-[#0C65A1] uppercase tracking-[0.06em] mb-2">
              Ventajas comerciales directas
            </p>
            <h2 className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] mb-3">
              ¿Por qué sumar el servicio de Mimos a tu negocio?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
              Un modelo de colaboración sencillo y sin fricción diseñado para pequeños comercios y negocios de proximidad en Vigo y municipios cercanos.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#F4F9FE] border border-slate-200/70 flex items-center justify-center text-[#0C65A1]">
                <TrendingUp className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#002147]">
                Comisión e ingresos extra
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Ganas un margen acordado por cada traje, vestido, abrigo, edredón o alfombra recibido en tu mostrador, sin gastos de consumo ni cuotas fijas.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#F4F9FE] border border-slate-200/70 flex items-center justify-center text-[#0C65A1]">
                <Users className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#002147]">
                Doble visita de clientes
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Cada cliente visita tu local dos veces: para entregar la prenda y para recogerla. Ese flujo favorece ventas cruzadas de tus propios productos.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#F4F9FE] border border-slate-200/70 flex items-center justify-center text-[#0C65A1]">
                <Truck className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#002147]">
                Logística en tu establecimiento
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Nuestra furgoneta pasa en rutas periódicas acordadas. No tienes que desplazarte ni cargar bultos: recogemos y entregamos en tu mostrador.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#F4F9FE] border border-slate-200/70 flex items-center justify-center text-[#0C65A1]">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#002147]">
                Resguardos claros y numerados
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Operativa ágil de depósito y entrega con resguardos oficiales para el cliente, identificación segura de cada prenda y control mensual de comisiones.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo Funciona el Día a Día: Los 4 Pasos con Fotografía Real */}
      <section className="py-14 lg:py-20 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <p className="text-xs font-semibold text-[#0C65A1] uppercase tracking-[0.06em]">
              Operativa sencilla y transparente
            </p>
            <h2 className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] mt-2 mb-3">
              Cómo funciona el día a día en 4 pasos
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
              Pensado para que atender a un cliente de tintorería te lleve apenas unos instantes y no interfiera con la actividad principal de tu tienda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {/* Paso 1 */}
            <article className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden bg-[#F4F9FE] border-b border-slate-200/70">
                {!failedImgs.paso1 ? (
                  <picture>
                    <source srcSet="/images/colaboradores/paso-1-recepcion-software.webp" type="image/webp" />
                    <img
                      src="/images/colaboradores/paso-1-recepcion-software.jpg"
                      alt="Paso 1: Atención y registro de prendas en el mostrador de un comercio colaborador"
                      width={1200}
                      height={670}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImgs((prev) => ({ ...prev, paso1: true }))}
                      className="w-full h-full object-cover"
                    />
                  </picture>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-semibold">
                    Paso 01 · Recepción con resguardo oficial
                  </div>
                )}
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                      Paso 01
                    </span>
                    <span className="text-xs text-slate-500">
                      Atención rápida en mostrador
                    </span>
                  </div>
                  <h3 className="font-editorial-display text-xl font-medium text-[#002147]">
                    Recepción ágil con resguardo oficial
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    El cliente entrega su ropa o alfombra en tu tienda. Se anota la prenda en el resguardo oficial de Mimos con el servicio solicitado: el cliente recibe su comprobante de depósito y las prendas quedan identificadas para la siguiente ruta de recogida.
                  </p>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 pt-3 border-t border-slate-200/80">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#13733B] shrink-0" aria-hidden="true" />
                    <span>Sin cálculos complejos ni dudas en tarifas</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#13733B] shrink-0" aria-hidden="true" />
                    <span>Identificación numerada para cada pedido</span>
                  </li>
                </ul>
              </div>
            </article>

            {/* Paso 2 */}
            <article className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden bg-[#F4F9FE] border-b border-slate-200/70">
                {!failedImgs.paso2 ? (
                  <picture>
                    <source srcSet="/images/colaboradores/paso-2-recogida-furgoneta.webp" type="image/webp" />
                    <img
                      src="/images/colaboradores/paso-2-recogida-furgoneta.jpg"
                      alt="Paso 2: Repartidor de Tintorería Mimos cargando prendas en furgoneta rotulada junto a la sede central de Navia"
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImgs((prev) => ({ ...prev, paso2: true }))}
                      className="w-full h-full object-cover"
                    />
                  </picture>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-semibold">
                    Paso 02 · Recogida periódica en furgoneta
                  </div>
                )}
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                      Paso 02
                    </span>
                    <span className="text-xs text-slate-500">
                      Rutas periódicas acordadas
                    </span>
                  </div>
                  <h3 className="font-editorial-display text-xl font-medium text-[#002147]">
                    Recogida en tu establecimiento por la furgoneta Mimos
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    Tú no te desplazas ni cargas bultos. Nuestra furgoneta y repartidor uniformado pasan periódicamente por tu establecimiento en los días acordados para recoger los pedidos y transportarlos de forma segura.
                  </p>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 pt-3 border-t border-slate-200/80">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#13733B] shrink-0" aria-hidden="true" />
                    <span>Frecuencias coordinadas según zona y pedidos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#13733B] shrink-0" aria-hidden="true" />
                    <span>Traspaso rápido con comprobante oficial</span>
                  </li>
                </ul>
              </div>
            </article>

            {/* Paso 3 */}
            <article className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden bg-[#F4F9FE] border-b border-slate-200/70">
                {!failedImgs.paso3 ? (
                  <picture>
                    <source srcSet="/images/colaboradores/paso-3-taller-tintoreria.webp" type="image/webp" />
                    <img
                      src="/images/colaboradores/paso-3-taller-tintoreria.jpg"
                      alt="Paso 3: Maquinaria industrial de lavado, secado y mesas de planchado profesional de Tintorería Mimos en Navia, Vigo"
                      width={1200}
                      height={750}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImgs((prev) => ({ ...prev, paso3: true }))}
                      className="w-full h-full object-cover"
                    />
                  </picture>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-semibold">
                    Paso 03 · Tratamiento en planta central de Navia
                  </div>
                )}
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                      Paso 03
                    </span>
                    <span className="text-xs text-slate-500">
                      Garantía artesanal e industrial
                    </span>
                  </div>
                  <h3 className="font-editorial-display text-xl font-medium text-[#002147]">
                    Tratamiento profesional en nuestra planta de Navia
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    En nuestra sede central de C/ As Teixugueiras, 11 (Vigo) tratamos cada prenda con más de 15 años de experiencia: desmanchado minucioso, tecnología ecológica Wet Cleaning, limpieza en seco en circuito cerrado y planchado artesanal en mesas de aspiración alemanas Veit.
                  </p>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 pt-3 border-t border-slate-200/80">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#13733B] shrink-0" aria-hidden="true" />
                    <span>Cuidado experto para trajes, sedas, pieles y edredones</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#13733B] shrink-0" aria-hidden="true" />
                    <span>El prestigio de tu comercio siempre respaldado</span>
                  </li>
                </ul>
              </div>
            </article>

            {/* Paso 4 */}
            <article className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] overflow-hidden flex flex-col justify-between">
              <div className="aspect-[16/10] overflow-hidden bg-[#F4F9FE] border-b border-slate-200/70">
                {!failedImgs.paso4 ? (
                  <picture>
                    <source srcSet="/images/colaboradores/paso-4-entrega-cliente.webp" type="image/webp" />
                    <img
                      src="/images/colaboradores/paso-4-entrega-cliente.jpg"
                      alt="Paso 4: Entrega de prenda limpia en funda protectora al cliente satisfecho en el mostrador"
                      width={1200}
                      height={670}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImgs((prev) => ({ ...prev, paso4: true }))}
                      className="w-full h-full object-cover"
                    />
                  </picture>
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-semibold">
                    Paso 04 · Entrega y liquidación de comisión
                  </div>
                )}
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                      Paso 04
                    </span>
                    <span className="text-xs text-slate-500">
                      Entrega y fidelización
                    </span>
                  </div>
                  <h3 className="font-editorial-display text-xl font-medium text-[#002147]">
                    Entrega cuidada y liquidación de tu comisión
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mt-2">
                    Te devolvemos las prendas protegidas en fundas individuales con percha. El cliente acude a retirar su pedido con el resguardo a tu mostrador y liquidas el margen de comisión acordado.
                  </p>
                </div>
                <ul className="space-y-1.5 text-xs text-slate-700 pt-3 border-t border-slate-200/80">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#13733B] shrink-0" aria-hidden="true" />
                    <span>Entrega protegida con presentación profesional</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#13733B] shrink-0" aria-hidden="true" />
                    <span>Liquidaciones mensuales claras y ordenadas</span>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Módulo Especial: «Nos encargamos de todo» */}
      <section className="py-14 lg:py-18 bg-[#F4F9FE] border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="inline-flex items-center gap-2 text-xs font-semibold text-[#0C65A1] uppercase tracking-[0.06em] mb-2">
              <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Operativa y respaldo</span>
            </p>
            <h2 className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em]">
              Nos encargamos de todo: resguardos oficiales, material y logística
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-3 leading-[1.65]">
              Sabemos que tu tiempo debe estar centrado en tu negocio. Por eso hemos simplificado la operativa al máximo para que ser punto colaborador sea cómodo, ágil y rentable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/80 space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#F4F9FE] border border-slate-200/70 flex items-center justify-center text-[#0C65A1]">
                <FileText className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#002147]">
                Resguardos oficiales claros
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Operativa sencilla pensada para el comercio de barrio. Identificación clara de cada prenda con resguardo oficial numerado, desglose del servicio y control mensual de liquidaciones.
              </p>
              <div className="text-xs text-[#0C65A1] font-semibold flex items-center gap-1.5 pt-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#13733B]" aria-hidden="true" />
                <span>Atención ágil sin complicaciones técnicas</span>
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/80 space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#F4F9FE] border border-slate-200/70 flex items-center justify-center text-[#0C65A1]">
                <Store className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#002147]">
                Material operativo incluido
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Te facilitamos el distintivo de «Punto Colaborador Oficial Mimos», cartelería informativa para el mostrador, talonarios con resguardos numerados y fundas protectoras para los traslados.
              </p>
              <div className="text-xs text-[#0C65A1] font-semibold flex items-center gap-1.5 pt-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#13733B]" aria-hidden="true" />
                <span>Identificación visible para tus vecinos</span>
              </div>
            </div>

            <div className="p-6 sm:p-7 rounded-2xl bg-white border border-slate-200/80 space-y-3">
              <div className="w-11 h-11 rounded-full bg-[#F4F9FE] border border-slate-200/70 flex items-center justify-center text-[#0C65A1]">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="text-base font-semibold text-[#002147]">
                Visibilidad en nuestra web oficial
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Una vez activada la colaboración, tu tienda se incorpora a nuestra página web oficial, al buscador de puntos y a nuestras páginas de localidad como punto recomendado en tu zona.
              </p>
              <div className="text-xs text-[#0C65A1] font-semibold flex items-center gap-1.5 pt-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#13733B]" aria-hidden="true" />
                <span>Visibilidad local hacia tu comercio</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Perfil Ideal: ¿A qué negocios les encaja a la perfección? */}
      <section className="py-14 lg:py-18 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-[#0C65A1] uppercase tracking-[0.06em]">
              Sinergia y compatibilidad
            </p>
            <h2 className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] mt-2 mb-3">
              ¿Para qué tipo de comercios está pensado?
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
              Cualquier establecimiento con mostrador y trato directo con el vecindario puede convertirse en punto oficial. Encaja especialmente bien en estos sectores:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                01 · Máxima afinidad
              </span>
              <h3 className="text-base font-semibold text-[#002147]">
                Arreglos de ropa y modisterías
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                El complemento natural: muchos clientes que llevan un bajo de pantalón, cremallera o entalle necesitan también lavar o planchar el traje o abrigo.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                02 · Hogar y textil
              </span>
              <h3 className="text-base font-semibold text-[#002147]">
                Mercerías y ropa de cama
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Público habitual de costura, lencería y hogar que valora disponer de tintorería y lavado de edredones sin desplazarse a otra zona.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                03 · Servicios de barrio
              </span>
              <h3 className="text-base font-semibold text-[#002147]">
                Reparación de calzado y llaves
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Negocios tradicionales de confianza y paso diario constante, donde los vecinos resuelven varios recados en un mismo trayecto.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                04 · Moda y eventos
              </span>
              <h3 className="text-base font-semibold text-[#002147]">
                Boutiques de moda y fiesta
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Ofrece a tus clientas la tranquilidad de cuidar sus vestidos de fiesta, comunión o ceremonia con la tintorería especializada que tú recomiendas.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                05 · Comercio de proximidad
              </span>
              <h3 className="text-base font-semibold text-[#002147]">
                Droguerías, papelerías y prensa
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Comercios situados en calles transitadas o plazas de barrio que buscan rentabilizar su mostrador y aumentar el paso de clientes.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white border border-slate-200/80 space-y-2">
              <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                06 · Expansión comarcal
              </span>
              <h3 className="text-base font-semibold text-[#002147]">
                Nuevas zonas de búsqueda activa
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Buscamos activamente comercios en barrios de Vigo (Calvario, Teis, Bouzas, Centro, Travesas) y municipios cercanos: Val Miñor, O Morrazo, O Porriño, Mos, Redondela, Ponteareas, Salceda o Tui.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Prueba Social Enlazada: Los 5 Puntos Colaboradores Actuales */}
      <section className="py-14 lg:py-18 bg-white border-b border-slate-200/70">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <p className="text-xs font-semibold text-[#0C65A1] uppercase tracking-[0.06em]">
              Red consolidada en Vigo y comarca
            </p>
            <h2 className="font-editorial-display text-2xl sm:text-3xl lg:text-4xl font-medium text-[#002147] tracking-[-0.02em] mt-2 mb-3">
              Nuestros {PUNTOS_COLABORADORES.length} puntos colaboradores actuales
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-[1.65]">
              Establecimientos reales con ficha propia en nuestra web donde ya operamos la recepción y entrega de pedidos:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PUNTOS_COLABORADORES.map((pto) => {
              const sheetHref = COLLABORATOR_SHEET_HREF[pto.id] ?? '/puntos-mimos';
              return (
                <a
                  key={pto.id}
                  href={sheetHref}
                  onClick={(e) => onNavigate(sheetHref, e)}
                  className="rounded-2xl border border-slate-200/80 hover:border-[#0C65A1] bg-[#FAF9F6] overflow-hidden flex flex-col justify-between transition-colors group"
                >
                  <div>
                    {pto.foto && !failedImgs[pto.id] && (
                      <div className="aspect-[16/10] overflow-hidden bg-[#F4F9FE] border-b border-slate-200/70">
                        <img
                          src={pto.foto}
                          alt={pto.nombre_mostrado}
                          width={1200}
                          height={670}
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() => setFailedImgs((prev) => ({ ...prev, [pto.id]: true }))}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    <div className="p-5 sm:p-6 pb-3 space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
                          {pto.localidad}
                        </span>
                        <span className="text-xs font-semibold text-[#13733B]">
                          Punto activo
                        </span>
                      </div>
                      <h3 className="font-editorial-display text-lg font-medium text-[#002147] group-hover:text-[#0C65A1] transition-colors">
                        {pto.nombre_mostrado}
                      </h3>
                      <p className="text-xs text-slate-600 flex items-start gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{pto.direccion}, {pto.codigo_postal} {pto.localidad}</span>
                      </p>
                      <p className="text-xs text-slate-500 flex items-start gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{pto.horario.resumen}</span>
                      </p>
                    </div>
                  </div>
                  <div className="px-5 sm:px-6 pb-5 pt-2">
                    <span className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-[#0C65A1] group-hover:underline">
                      <span>Ver ficha oficial del punto</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Formulario y Contacto Directo */}
      <section className="py-14 lg:py-18 bg-[#FAF9F6] border-b border-slate-200/70">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 sm:p-10">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-semibold text-[#0C65A1] uppercase tracking-[0.06em]">
                Solicitud sin compromiso
              </p>
              <h2 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] mt-1.5 mb-2">
                ¿Quieres que visitemos tu comercio o hablemos por teléfono?
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Rellena estos breves datos para explicarte las condiciones, márgenes de comisión acordados y resolver cualquier duda.
              </p>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!aceptoPrivacidad) {
                  setErrorPrivacidad('Debes aceptar la política de privacidad para continuar.');
                  return;
                }
                setErrorPrivacidad('');
                setSolicitudPreparada(true);
                trackFormPrepared(
                  typeof window !== 'undefined' ? window.location.pathname : '/se-punto-colaborador',
                  'collaborator_application'
                );
              }}
              className="space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="colab-nombre-comercio" className="block text-xs font-semibold text-[#002147] mb-1.5">
                    Nombre de tu comercio o negocio *
                  </label>
                  <input
                    id="colab-nombre-comercio"
                    type="text"
                    required
                    value={nombreComercio}
                    onChange={(e) => {
                      setNombreComercio(e.target.value);
                      setSolicitudPreparada(false);
                    }}
                    placeholder="Ej. Mercería Carmen / Modas Gómez"
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl border border-slate-300 bg-[#FAF9F6] text-slate-900 text-base lg:text-sm focus:ring-2 focus:ring-[#0C65A1] focus:bg-white outline-hidden"
                  />
                </div>

                <div>
                  <label htmlFor="colab-persona-contacto" className="block text-xs font-semibold text-[#002147] mb-1.5">
                    Persona de contacto *
                  </label>
                  <input
                    id="colab-persona-contacto"
                    type="text"
                    required
                    value={personaContacto}
                    onChange={(e) => {
                      setPersonaContacto(e.target.value);
                      setSolicitudPreparada(false);
                    }}
                    placeholder="Tu nombre y apellidos"
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl border border-slate-300 bg-[#FAF9F6] text-slate-900 text-base lg:text-sm focus:ring-2 focus:ring-[#0C65A1] focus:bg-white outline-hidden"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <label htmlFor="colab-tipo-negocio" className="block text-xs font-semibold text-[#002147] mb-1.5">
                    Tipo de actividad
                  </label>
                  <select
                    id="colab-tipo-negocio"
                    value={tipoNegocio}
                    onChange={(e) => {
                      setTipoNegocio(e.target.value);
                      setSolicitudPreparada(false);
                    }}
                    className="w-full min-h-[44px] px-3 py-2.5 rounded-2xl border border-slate-300 bg-[#FAF9F6] text-slate-900 text-base lg:text-sm focus:ring-2 focus:ring-[#0C65A1] focus:bg-white outline-hidden"
                  >
                    <option value="Tienda de arreglos de ropa / Modistería">
                      Arreglos de ropa / Modistería
                    </option>
                    <option value="Mercería / Lencería / Hogar">
                      Mercería / Ropa de hogar
                    </option>
                    <option value="Reparación de calzado / Llaves">
                      Reparación calzado / Llaves
                    </option>
                    <option value="Boutique de moda / Fiesta">
                      Boutique de moda / Fiesta
                    </option>
                    <option value="Droguería / Papelería / Otros">
                      Droguería / Papelería / Otros
                    </option>
                  </select>
                </div>

                <div>
                  <label htmlFor="colab-localidad" className="block text-xs font-semibold text-[#002147] mb-1.5">
                    Localidad / Municipio *
                  </label>
                  <input
                    id="colab-localidad"
                    type="text"
                    required
                    value={localidad}
                    onChange={(e) => {
                      setLocalidad(e.target.value);
                      setSolicitudPreparada(false);
                    }}
                    placeholder="Ej. Vigo, Cangas, Nigrán, Baiona, Mos..."
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl border border-slate-300 bg-[#FAF9F6] text-slate-900 text-base lg:text-sm focus:ring-2 focus:ring-[#0C65A1] focus:bg-white outline-hidden"
                  />
                </div>

                <div>
                  <label htmlFor="colab-telefono" className="block text-xs font-semibold text-[#002147] mb-1.5">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    id="colab-telefono"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    required
                    value={telefono}
                    onChange={(e) => {
                      setTelefono(e.target.value);
                      setSolicitudPreparada(false);
                    }}
                    placeholder="Ej. 600 000 000"
                    className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl border border-slate-300 bg-[#FAF9F6] text-slate-900 text-base lg:text-sm focus:ring-2 focus:ring-[#0C65A1] focus:bg-white outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="colab-direccion" className="block text-xs font-semibold text-[#002147] mb-1.5">
                  Dirección o zona de la tienda
                </label>
                <input
                  id="colab-direccion"
                  type="text"
                  value={direccion}
                  onChange={(e) => {
                    setDireccion(e.target.value);
                    setSolicitudPreparada(false);
                  }}
                  placeholder="Calle, número o barrio aproximado"
                  className="w-full min-h-[44px] px-4 py-2.5 rounded-2xl border border-slate-300 bg-[#FAF9F6] text-slate-900 text-base lg:text-sm focus:ring-2 focus:ring-[#0C65A1] focus:bg-white outline-hidden"
                />
              </div>

              <div>
                <label htmlFor="colab-observaciones" className="block text-xs font-semibold text-[#002147] mb-1.5">
                  Comentarios o dudas que quieras comentarnos
                </label>
                <textarea
                  id="colab-observaciones"
                  rows={3}
                  value={observaciones}
                  onChange={(e) => {
                    setObservaciones(e.target.value);
                    setSolicitudPreparada(false);
                  }}
                  placeholder="Ej. Horario de apertura, si dispones de perchero, etc."
                  className="w-full px-4 py-2.5 rounded-2xl border border-slate-300 bg-[#FAF9F6] text-slate-900 text-base lg:text-sm focus:ring-2 focus:ring-[#0C65A1] focus:bg-white outline-hidden"
                />
              </div>

              {/* Casilla de privacidad con área táctil amplia */}
              <div className="pt-1">
                <label
                  htmlFor="colab-privacidad"
                  className="flex items-start gap-3 min-h-[44px] py-1.5 cursor-pointer"
                >
                  <input
                    id="colab-privacidad"
                    type="checkbox"
                    checked={aceptoPrivacidad}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setAceptoPrivacidad(checked);
                      if (checked) {
                        setErrorPrivacidad('');
                      } else {
                        setSolicitudPreparada(false);
                      }
                    }}
                    className="mt-0.5 h-5 w-5 shrink-0 rounded border-slate-300 text-[#0C65A1] focus:ring-[#0C65A1]"
                  />
                  <span className="text-xs text-slate-600 leading-relaxed">
                    He leído y acepto la{' '}
                    <a
                      href="/privacidad"
                      onClick={(e) => onNavigate('/privacidad', e)}
                      className="font-semibold text-[#0C65A1] underline"
                    >
                      política de privacidad
                    </a>
                    . Entiendo que este formulario estructura un mensaje en mi navegador para enviarlo voluntariamente por WhatsApp o correo electrónico a Tintorería Mimos Navia, S.L.
                  </span>
                </label>
                {errorPrivacidad && (
                  <p role="alert" className="text-xs font-semibold text-red-700 mt-1.5">
                    {errorPrivacidad}
                  </p>
                )}
              </div>

              {/* Botón de envío en 2 pasos */}
              {!solicitudPreparada ? (
                <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 min-h-[48px] bg-[#0C65A1] hover:bg-[#002147] text-white font-semibold text-sm sm:text-base px-8 py-3.5 rounded-full transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Preparar solicitud</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-white border border-slate-300 hover:border-[#002147] text-[#002147] font-medium text-sm px-6 py-3.5 rounded-full transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4 text-[#13733B] shrink-0" aria-hidden="true" />
                        <span>Mensaje copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                        <span>Copiar datos</span>
                      </>
                    )}
                  </button>
                </div>
              ) : (
                <div
                  ref={preparedActionsRef}
                  className="p-4 sm:p-5 rounded-2xl bg-[#F4F9FE] border border-slate-200/80 space-y-3"
                >
                  <p className="text-xs font-semibold text-[#002147]">
                    Solicitud preparada. Elige cómo quieres enviárnosla:
                  </p>
                  <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackWhatsAppClick(
                          typeof window !== 'undefined' ? window.location.pathname : '/se-punto-colaborador',
                          'collaborator_form'
                        )
                      }
                      className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm py-3 px-5 rounded-full transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Enviar solicitud por WhatsApp a Mimo</span>
                    </a>
                    <a
                      href={collaboratorMailtoHref}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-white border border-[#002147] hover:bg-[#002147] text-[#002147] hover:text-white font-semibold text-sm py-3 px-5 rounded-full transition-colors"
                    >
                      <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>Enviar por Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyMessage}
                      className="min-h-[48px] inline-flex items-center justify-center gap-2 bg-white border border-slate-300 hover:border-[#0C65A1] text-[#002147] font-medium text-sm py-3 px-5 rounded-full transition-colors cursor-pointer"
                    >
                      {copied ? (
                        <>
                          <Check className="w-4 h-4 text-[#13733B] shrink-0" aria-hidden="true" />
                          <span>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 text-[#0C65A1] shrink-0" aria-hidden="true" />
                          <span>Copiar datos</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {copyError && (
                <p role="status" className="text-xs text-slate-600">
                  Tu navegador ha bloqueado la copia automática. Usa los botones de WhatsApp o Email para enviar el texto preparado.
                </p>
              )}
            </form>
          </div>
        </div>
      </section>

      {/* Sección: Preguntas frecuentes para Colaboradores */}
      <section className="py-14 lg:py-18 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1]">
            <HelpCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Dudas habituales</span>
          </p>
          <h2 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] pb-2">
            Preguntas frecuentes sobre la red de colaboradores
          </h2>

          <div className="divide-y divide-slate-200/80 border-t border-b border-slate-200/80">
            {faqs.map((faq, idx) => (
              <details key={idx} className="group py-3 sm:py-4">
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
      </section>
    </main>
  );
};
