import React from 'react';
import {
  REGISTROS_PUNTOS,
  PuntoRegistro,
  buildGoogleMapsUrl,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import { ZONAS_SEO_LOCAL } from '../data/zonasSeoData';
import { getStoreStatusById } from '../utils/storeStatus';
import { EstablishmentSheet } from './EstablishmentSheet';

interface PuntoGondomarFichaProps {
  onNavigate?: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  isModal?: boolean;
  onClose?: () => void;
}

export const PuntoGondomarFicha: React.FC<PuntoGondomarFichaProps> = ({
  onNavigate,
  isModal = false,
  onClose,
}) => {
  const punto: PuntoRegistro =
    REGISTROS_PUNTOS.find((p: PuntoRegistro) => p.id === 'punto-gondomar') ??
    REGISTROS_PUNTOS[0];

  const storeStatus = getStoreStatusById('punto-gondomar');
  const whatsappUrl = buildMimoWhatsAppUrl(
    'Hola, Mimo. Quiero hacer una consulta sobre el punto colaborador de Puntadas No Aire en Gondomar (Avda. Elduayen, 9).'
  );
  const mapsUrl = buildGoogleMapsUrl(punto);

  const faqItems = (
    ZONAS_SEO_LOCAL.find((z) => z.url === '/zonas/gondomar')?.preguntasFrecuentes ?? []
  ).map((item) => ({
    question: item.pregunta,
    answer: item.respuesta,
  }));

  return (
    <EstablishmentSheet
      onNavigate={onNavigate}
      isModal={isModal}
      onClose={onClose}
      storeId={punto.id}
      modalLabel="Ficha del Establecimiento Colaborador"
      establishmentKindLabel="Punto Colaborador Mimos · Taller In Situ"
      heroEyebrow="Punto Colaborador Oficial · Gondomar"
      isOpen={storeStatus.isOpen}
      statusText={storeStatus.statusText}
      pageTitle="Tintorería, lavandería y costura Mimos en Gondomar (Puntadas No Aire)"
      modalTitle="Puntadas No Aire (Gondomar)"
      subtitle="Punto Oficial Tintorería Mimos y Taller de Costura en Val Miñor"
      lightboxSubtitle="Punto Colaborador Oficial Mimos · Gondomar (Val Miñor)"
      fallbackIcon="handshake"
      photos={[
        {
          id: 'fachada1',
          buttonLabel: '1. Fachada & Entrada',
          url: '/images/puntadas-no-aire/fachada-puntadas-no-aire-gondomar.webp',
          width: 1000,
          height: 558,
          titulo: 'Fachada Principal y Entrada Oficial',
          subtitulo: 'Entrada comercial de Puntadas No Aire en Avda. Elduayen, 9 (Gondomar).',
          tag: 'Fachada Principal',
          detalle:
            'Acceso a cota cero en la avenida principal de Gondomar. Punto colaborador oficial de Tintorería Mimos con recepción directa de tintorería y taller de costura in situ.',
        },
        {
          id: 'interior',
          buttonLabel: '2. Mostrador & Taller',
          url: '/images/puntadas-no-aire/interior-taller-puntadas-no-aire-gondomar.webp',
          width: 1200,
          height: 670,
          titulo: 'Interior: Taller de Costura y Mostrador',
          subtitulo: 'Mostrador de atención al público, taller de confección y recepción de prendas.',
          tag: 'Taller In Situ & Mostrador',
          detalle:
            'Taller artesanal de costura equipado con maquinaria profesional donde se reciben tus prendas para tintorería, colada o alfombras, y se realizan composturas y arreglos textiles con toma de medidas directa.',
        },
        {
          id: 'fachada2',
          buttonLabel: '3. Escaparate & Acceso',
          url: '/images/puntadas-no-aire/escaparate-puntadas-no-aire-gondomar.webp',
          width: 1000,
          height: 558,
          titulo: 'Perspectiva Exterior y Escaparate',
          subtitulo: 'Escaparate y visibilidad comercial en Avda. Elduayen (Val Miñor).',
          tag: 'Escaparate y Acceso',
          detalle:
            'Ubicación céntrica y muy cómoda en el Val Miñor para depositar y retirar prendas con facilidad, evitando desplazamientos innecesarios a Vigo.',
        },
      ]}
      addressNode={
        <>
          <strong>Avda. Elduayen, 9, bajo</strong>, 36380 Gondomar (Pontevedra).
        </>
      }
      quickInfoBox={[
        {
          icon: 'car',
          content: (
            <>
              <strong>Aparcamiento & Acceso:</strong> En la arteria principal de Gondomar, con zonas
              de estacionamiento en la avenida y calles próximas para entrega y recogida ágil.
            </>
          ),
        },
        {
          icon: 'clock',
          content: (
            <>
              <strong>Horario Temprano:</strong> Abre a las <strong>08:00 h</strong> de martes a
              viernes, perfecto para dejar encargos antes de la jornada laboral.
            </>
          ),
        },
      ]}
      whatsappUrl={whatsappUrl}
      whatsappButtonLabel="WhatsApp con Mimo"
      phoneHref={`+34${punto.telefono}`}
      phoneDisplay={punto.telefonos_mostrados}
      mapsUrl={mapsUrl}
      mapsButtonLabel="Cómo llegar (Ruta en Google Maps)"
      shareUrlPath="/zonas/gondomar"
      shareButtonTitle="Copiar enlace de Gondomar"
      highlightsSectionAriaLabel="Ventajas y características de Puntadas No Aire Gondomar"
      highlights={[
        {
          icon: 'scissors',
          title: 'Taller Propio In Situ',
          description:
            'Modistería y costura en la tienda con maquinaria para bajos exprés (preguntando antes disponibilidad en taller) y arreglos personalizados.',
        },
        {
          icon: 'clock',
          title: 'Apertura a las 08:00',
          description:
            'De martes a viernes abierto desde primera hora para dejar tu ropa antes de ir a trabajar.',
        },
        {
          icon: 'sparkles',
          title: 'Punto Oficial Mimos',
          description:
            'Recepción de tintorería, trajes y edredones (para nuestra central de Vigo) y alfombras (con taller especialista).',
        },
        {
          icon: 'shield',
          title: 'Garantía y Mismo Precio',
          description:
            'Mismas tarifas que en nuestras sedes de Vigo, resguardo oficial y custodia garantizada.',
        },
      ]}
      scheduleTitle="Horario de Atención al Público"
      scheduleSubtitle="Atención directa en mostrador"
      scheduleRows={[
        {
          day: 'Lunes',
          note: 'Jornada partida',
          hours: ['10:00 – 13:30', '16:00 – 19:00'],
        },
        {
          day: 'Martes y Miércoles',
          note: '',
          highlight: true,
          highlightNote: '¡Apertura temprana a las 08:00!',
          hours: ['08:00 – 14:00', '16:00 – 19:00'],
        },
        {
          day: 'Jueves y Viernes',
          note: '',
          highlight: true,
          highlightNote: 'Mañanas continuas desde las 08:00',
          hours: ['08:00 – 14:00'],
        },
        {
          day: 'Sábados',
          note: 'Mañanas',
          hours: ['10:00 – 13:30'],
        },
        {
          day: 'Domingos',
          note: 'Descanso semanal',
          hours: ['Cerrado'],
          muted: true,
        },
      ]}
      scheduleFooterNotes={[
        {
          type: 'payment',
          content: (
            <>
              <strong>Formas de pago:</strong> Efectivo y Tarjeta (consulta en mostrador otros medios
              disponibles).
            </>
          ),
        },
        {
          type: 'receipt',
          content: (
            <>
              <strong>Resguardo oficial:</strong> Entrega con justificante numerado garantizado.
            </>
          ),
        },
      ]}
      atelierPanel={{
        icon: 'scissors',
        title: 'Taller Propio de Modistería & Costura In Situ',
        subtitle: 'Maquinaria y confección experta en el propio taller de Puntadas No Aire',
        badgeLabel: 'Servicio Confirmado',
        description: (
          <>
            En <strong>Puntadas No Aire (Gondomar)</strong> cuentas con servicio in situ de
            composturas de ropa y arreglos artesanales, combinado con la recepción para el cuidado
            integral de tintorería, edredones y colada de Mimos en el Val Miñor.
          </>
        ),
        items: [
          {
            title: 'Bajos y bastillas de pantalón',
            description:
              'Acabado original en vaqueros, invisible en trajes de vestir, faldas y abrigos.',
          },
          {
            title: 'Cambio de cremalleras y botones',
            description:
              'Cremalleras metálicas, invisibles o reforzadas en cazadoras, anoraks y pantalones.',
          },
          {
            title: 'Ajuste de talla y cintura',
            description:
              'Estrechar o ensanchar prendas, meter laterales y adaptar vestidos a tu medida.',
          },
          {
            title: 'Zurcidos y rotos',
            description:
              'Reparación de descosidos, costuras abiertas, coderas y refuerzos textiles.',
          },
          {
            title: 'Textiles del hogar',
            description: 'Ajuste de cortinas, cojines, dobladillos y composturas domésticas.',
          },
          {
            title: 'Recepción directa de tintorería',
            description:
              'Entrega de trajes, abrigos, vestidos de fiesta, mantas y alfombras para Mimos.',
          },
        ],
        footer: {
          kind: 'link',
          text: '¿Buscas más información sobre tipos de arreglos?',
          linkHref: '/arreglos-de-ropa-vigo',
          linkLabel: 'Ver sección completa de Arreglos de Ropa',
          closeModalOnNavigate: true,
        },
      }}
      servicesSection={{
        kicker: 'Catálogo de Mostrador',
        verifiedLabel: '100% Confirmado en Gondomar',
        title: 'Servicios de Tintorería y Costura en Puntadas No Aire',
        intro:
          'Recepción directa en mostrador para particulares y familias de Gondomar, Nigrán, Baiona y todo el Val Miñor. Sin desplazamientos a Vigo y con garantía Mimos.',
        cards: [
          {
            icon: 'shirt',
            title: 'Tintorería y Limpieza en Seco',
            description:
              'Trajes de chaqueta, americanas, abrigos de lana, gabardinas, cazadoras y vestidos delicados tratados en la central de Mimos en Vigo.',
            bullets: [
              'Desmanchado manual especializado',
              'Planchado profesional con entrega en percha y funda',
            ],
          },
          {
            icon: 'layers',
            title: 'Edredones Nórdicos y Mantas',
            description:
              'Lavado e higienización térmica de edredones de pluma, plumón y fibras sintéticas, con secado controlado para esponjar el relleno natural.',
            bullets: [
              'Tratamiento bactericida y antiácaros',
              'Embolsado higiénico listo para guardar',
            ],
          },
          {
            icon: 'car',
            title: 'Punto Receptor de Alfombras',
            description:
              'Deja tus alfombras de lana, sintéticas o pelo largo en Gondomar. Las medimos y coordinamos su limpieza con taller especialista colaborador.',
            bullets: [
              'Desempolvado y limpieza profunda',
              'Ahorra el viaje con la alfombra en coche hasta Vigo',
            ],
          },
          {
            icon: 'clock',
            title: 'Colada Familiar & Planchado',
            description:
              'Servicio por coladas y planchado profesional de camisas y prendas de uso diario. Ropa limpia, doblada y lista para colocar en el armario.',
            bullets: [
              'Camisas planchadas en percha impecables',
              'Detergentes hipoalergénicos de alta calidad',
            ],
          },
          {
            icon: 'scissors',
            title: 'Taller de Costura In Situ',
            description:
              'Toma de medidas, prueba de prendas, corte de bajos, ajuste de cinturas y reparación de cremalleras realizado directamente en el establecimiento de Gondomar.',
            bullets: ['Atención artesanal personalizada', 'Rapidez y acabados precisos'],
          },
          {
            icon: 'truck',
            title: 'Coordinación de Entrega a Domicilio',
            description:
              '¿Prefieres dejar tus prendas en Puntadas No Aire pero recibirlas en tu casa de Gondomar, Nigrán, Baiona o Vigo cuando estén listas? Podemos coordinar la entrega directa por WhatsApp.',
            bullets: [
              'Horarios concertados con antelación',
              'Furgoneta propia acondicionada para prendas colgadas',
            ],
          },
        ],
      }}
      planningSection={{
        eyebrow: 'Operativa Transparente',
        title: 'Qué Tratamos en Puntadas No Aire y Cómo Se Gestiona Cada Encargo',
        rightNote: 'Plazo exacto confirmado en mostrador o por WhatsApp según prenda y ruta',
        columns: {
          col1: 'Servicio / Tipo de Prenda',
          col2: 'Dónde se procesa',
          col3: 'Modalidad',
          col4: 'Detalle Operativo',
        },
        rows: [
          {
            service: 'Bajos, cremalleras y ajustes de costura',
            primaryValue: 'Taller in situ (Puntadas No Aire)',
            badgeText: 'En la propia tienda',
            badgeTone: 'success',
            detail: 'Toma de medidas, prueba y confección artesanal directa en Gondomar.',
          },
          {
            service: 'Trajes de chaqueta, americanas y vestidos',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Ruta oficial Mimos',
            badgeTone: 'info',
            detail: 'Desmanchado manual, limpieza según etiqueta y planchado profesional en central.',
          },
          {
            service: 'Edredones nórdicos, mantas y cortinas',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Ruta oficial Mimos',
            badgeTone: 'info',
            detail: 'Lavado de gran capacidad y secado lento para devolver volumen al relleno.',
          },
          {
            service: 'Limpieza e higienizado de alfombras',
            primaryValue: 'Taller especialista colaborador',
            secondaryText: 'Recepción en Gondomar',
            detail: 'Medición en tienda; desempolvado mecánico, lavado plano y secado controlado.',
          },
          {
            service: 'Colada familiar y planchado de camisas',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Ruta oficial Mimos',
            badgeTone: 'info',
            detail: 'Lavado higienizante, secado completo y doblado o planchado en percha.',
          },
        ],
      }}
      directionsSection={{
        eyebrow: 'Accesibilidad y Transporte',
        title: 'Cómo Llegar a Puntadas No Aire en Gondomar',
        intro:
          'Situado en la céntrica Avda. Elduayen, 9, arteria neurálgica de Gondomar que conecta fácilmente con Nigrán, Baiona, Tomiño y Vigo.',
        cards: [
          {
            icon: 'car',
            title: 'En Coche Particular',
            paragraph1:
              'Zonas de estacionamiento y parada a lo largo de la propia avenida y calles limítrofes del centro urbano.',
            paragraph2:
              'Facilidad para una parada breve al dejar o retirar bultos voluminosos (alfombras, nórdicos).',
          },
          {
            icon: 'bus',
            title: 'En Autobús (Val Miñor)',
            paragraph1:
              'Líneas del transporte metropolitano que enlazan Vigo con Gondomar, Nigrán, Ramallosa y Baiona con parada cercana.',
            paragraph2:
              'Paradas de autobús urbano e interurbano en el centro de Gondomar, accesibles a pie hasta la avenida.',
          },
          {
            icon: 'map-pin',
            title: 'A Pie por Gondomar',
            paragraph1:
              'En pleno corazón urbano de Gondomar, accesible a pie desde la zona comercial, colegios y plazas locales.',
            paragraph2: 'Acceso a cota cero sin escalones, cómodo y accesible.',
          },
        ],
        gpsTitle: '¿Quieres que tu navegador te guíe hasta la puerta?',
        gpsSubtitle: 'Coordenadas GPS: 42.11151, -8.762659 · Avda. Elduayen, 9, Gondomar',
      }}
      faqSection={{
        title: 'Preguntas Frecuentes sobre el Punto Puntadas No Aire en Gondomar',
        subtitle:
          'Todo lo que necesitas saber para entregar tus prendas o encargar arreglos en el Val Miñor.',
        items: faqItems,
        bottomCrossLink: {
          leadBold: '¿Vives en Nigrán o Baiona?',
          text: 'Nigrán no tiene tienda física propia; puedes entregar sin mínimo en Gondomar o solicitar ruta a domicilio.',
          href: '/zonas/nigran',
          label: 'Ver servicio en Nigrán',
        },
      }}
      closingSection={{
        eyebrow: 'La tecnología de Mimos con la atención cercana de Puntadas No Aire',
        title: 'Cuidado textil profesional y taller de costura en Gondomar (Val Miñor)',
        description:
          'En Puntadas No Aire (Avda. Elduayen, 9) dispones del servicio conjunto de costura in situ y los procesos de tintorería e higienización de Tintorería Mimos con la comodidad de estar en tu propia localidad.',
        whatsappLabel: 'Consultar ahora con Mimo',
        ositoSrc: '/images/ositos/osito-costura.webp',
      }}
    />
  );
};
