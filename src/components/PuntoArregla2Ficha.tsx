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

interface PuntoArregla2FichaProps {
  onNavigate?: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  isModal?: boolean;
  onClose?: () => void;
}

export const PuntoArregla2Ficha: React.FC<PuntoArregla2FichaProps> = ({
  onNavigate,
  isModal = false,
  onClose,
}) => {
  const punto: PuntoRegistro =
    REGISTROS_PUNTOS.find((p: PuntoRegistro) => p.id === 'punto-ponteareas') ??
    REGISTROS_PUNTOS[1];

  const storeStatus = getStoreStatusById('punto-ponteareas');
  const whatsappUrl = buildMimoWhatsAppUrl(
    'Hola, Mimo. Quiero hacer una consulta sobre el punto colaborador de Arregla2 en Ponteareas (C/ Argentina, 4).'
  );
  const mapsUrl = buildGoogleMapsUrl(punto);

  const faqItems = (
    ZONAS_SEO_LOCAL.find((z) => z.url === '/zonas/ponteareas')?.preguntasFrecuentes ?? []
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
      heroEyebrow="Punto Colaborador Oficial · Ponteareas"
      isOpen={storeStatus.isOpen}
      statusText={storeStatus.statusText}
      pageTitle="Tintorería, lavandería y costura Mimos en Ponteareas (Arregla2)"
      modalTitle="Arregla2 (Ponteareas)"
      subtitle="Punto Oficial Tintorería Mimos y Taller de Costura en O Condado"
      lightboxSubtitle="Punto Colaborador Oficial Mimos · Ponteareas (O Condado)"
      fallbackIcon="handshake"
      photos={[
        {
          id: 'fachada1',
          buttonLabel: '1. Fachada & Rótulo',
          url: '/images/arregla2-ponteareas/fachada-arregla2-ponteareas.webp',
          width: 1200,
          height: 670,
          titulo: 'Fachada Principal y Rótulo Oficial',
          subtitulo: 'Entrada y rótulo de Arregla2 en C/ Argentina, 4 (Ponteareas).',
          tag: 'Fachada Principal',
          detalle:
            'Acceso a cota cero en el centro urbano de Ponteareas. Punto colaborador oficial de Tintorería Mimos con recepción directa de tintorería y taller de costura in situ.',
        },
        {
          id: 'interior',
          buttonLabel: '2. Mostrador & Taller',
          url: '/images/arregla2-ponteareas/interior-taller-arregla2-ponteareas.webp',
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
          url: '/images/arregla2-ponteareas/escaparate-arregla2-ponteareas.webp',
          width: 1200,
          height: 670,
          titulo: 'Perspectiva Exterior y Escaparate',
          subtitulo: 'Escaparate y visibilidad comercial de Arregla2 en C/ Argentina (O Condado).',
          tag: 'Escaparate y Acceso',
          detalle:
            'Ubicación céntrica y muy cómoda en O Condado para depositar y retirar prendas con facilidad, evitando desplazamientos innecesarios a Vigo.',
        },
      ]}
      addressNode={
        <>
          <strong>C/ Argentina, 4</strong>, 36860 Ponteareas (Pontevedra).
        </>
      }
      quickInfoBox={[
        {
          icon: 'car',
          content: (
            <>
              <strong>Aparcamiento & Acceso:</strong> En el casco urbano de Ponteareas, con zonas de
              parada y estacionamiento en calles aledañas para entrega y recogida ágil.
            </>
          ),
        },
        {
          icon: 'clock',
          content: (
            <>
              <strong>Horario Comercial:</strong> L-V 09:30-13:30 y 16:00-19:30 · Sábados
              09:30-13:30.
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
      shareUrlPath="/zonas/ponteareas"
      shareButtonTitle="Copiar enlace de Ponteareas"
      highlightsSectionAriaLabel="Ventajas y características de Arregla2 Ponteareas"
      highlights={[
        {
          icon: 'scissors',
          title: 'Taller Propio In Situ',
          description:
            'Modistería y costura en la propia tienda con maquinaria para bajos exprés (preguntando antes en taller) y arreglos a medida.',
        },
        {
          icon: 'clock',
          title: 'Horario Comercial',
          description:
            'Mañana y tarde de lunes a viernes, y sábados por la mañana para tu comodidad en O Condado.',
        },
        {
          icon: 'sparkles',
          title: 'Punto Oficial Mimos',
          description:
            'Recepción de tintorería, trajes, vestidos y edredones (a nuestra central de Vigo) y alfombras (con taller especialista).',
        },
        {
          icon: 'shield',
          title: 'Garantía y Mismo Precio',
          description:
            'Mismas tarifas oficiales que en Vigo, resguardo numerado y custodia garantizada.',
        },
      ]}
      scheduleTitle="Horario de Atención al Público"
      scheduleSubtitle="Atención directa en mostrador"
      scheduleRows={[
        {
          day: 'Lunes a Viernes',
          note: 'Jornada habitual',
          hours: ['09:30 – 13:30', '16:00 – 19:30'],
        },
        {
          day: 'Sábados',
          note: 'Mañanas',
          hours: ['09:30 – 13:30'],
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
        subtitle:
          'Maquinaria y confección experta en el propio taller de Arregla2 en Ponteareas',
        badgeLabel: 'Servicio Confirmado',
        description: (
          <>
            En <strong>Arregla2 (Ponteareas)</strong> cuentas con servicio in situ de composturas
            de ropa y arreglos textiles con toma de medidas directa, combinado con la recepción para
            el cuidado integral de tintorería, edredones y colada de Mimos en toda la comarca de O
            Condado.
          </>
        ),
        items: [
          {
            title: 'Bajos y bastillas de pantalón',
            description:
              'Acabado original en vaqueros, dobladillo invisible en trajes de vestir, faldas y abrigos.',
          },
          {
            title: 'Cambio de cremalleras y botones',
            description:
              'Cremalleras metálicas, invisibles o reforzadas en cazadoras, anoraks, vestidos y pantalones.',
          },
          {
            title: 'Ajuste de talla y cintura',
            description:
              'Estrechar o ensanchar prendas, meter laterales y adaptar trajes y vestidos a tu silueta.',
          },
          {
            title: 'Zurcidos y rotos',
            description: 'Reparación de descosidos, costuras abiertas, rotos y refuerzos textiles.',
          },
          {
            title: 'Textiles del hogar',
            description:
              'Ajuste de cortinas, cojines, dobladillos de mantelería y composturas domésticas.',
          },
          {
            title: 'Recepción directa de tintorería',
            description:
              'Entrega de trajes, vestidos de fiesta, abrigos, edredones y alfombras para Mimos.',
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
        verifiedLabel: '100% Confirmado en Ponteareas',
        title: 'Servicios de Tintorería y Costura en Arregla2',
        intro:
          'Recepción directa en mostrador para particulares y familias de Ponteareas, Mondariz, Salvaterra de Miño, As Neves y O Condado. Sin desplazamientos a Vigo y con la máxima garantía de Tintorería Mimos.',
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
              'Deja tus alfombras de lana, sintéticas o pelo largo en Arregla2 Ponteareas. Las medimos y coordinamos su limpieza con taller especialista colaborador.',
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
              'Toma de medidas, prueba de prendas, corte de bajos, ajuste de cinturas y sustitución de cremalleras realizado directamente en el establecimiento de Ponteareas.',
            bullets: ['Atención artesanal personalizada', 'Rapidez y acabados precisos'],
          },
          {
            icon: 'truck',
            title: 'Coordinación de Entrega a Domicilio',
            description:
              '¿Prefieres dejar tus prendas en Arregla2 pero recibirlas en tu casa de Ponteareas, Mondariz, Salvaterra o Vigo cuando estén listas? Podemos coordinar la entrega directa por WhatsApp.',
            bullets: [
              'Horarios concertados con antelación',
              'Furgoneta propia acondicionada para prendas colgadas',
            ],
          },
        ],
      }}
      planningSection={{
        eyebrow: 'Operativa Transparente',
        title: 'Qué Tratamos en Arregla2 y Cómo Se Gestiona Cada Encargo',
        rightNote: 'Plazo exacto confirmado en mostrador o por WhatsApp según prenda y ruta',
        columns: {
          col1: 'Servicio / Tipo de Prenda',
          col2: 'Dónde se procesa',
          col3: 'Modalidad',
          col4: 'Detalle Operativo',
        },
        rows: [
          {
            service: 'Bajos, cremalleras y composturas de costura',
            primaryValue: 'Taller in situ (Arregla2)',
            badgeText: 'En la propia tienda',
            badgeTone: 'success',
            detail: 'Toma de medidas, prueba y confección artesanal directa en Ponteareas.',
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
            secondaryText: 'Recepción en Ponteareas',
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
        title: 'Cómo Llegar a Arregla2 en Ponteareas',
        intro:
          'Situado en C/ Argentina, 4, en el corazón comercial de Ponteareas, con rápida conexión con Mondariz, Salvaterra, As Neves, O Porriño y la A-52.',
        cards: [
          {
            icon: 'car',
            title: 'En Coche Particular',
            paragraph1:
              'Zonas de estacionamiento y parada en las calles aledañas a C/ Argentina y plazas del centro urbano.',
            paragraph2:
              'Facilidad para una parada breve al dejar o retirar bultos voluminosos (alfombras, edredones).',
          },
          {
            icon: 'bus',
            title: 'En Autobús (O Condado)',
            paragraph1:
              'Conexión directa con la estación de autobuses de Ponteareas y líneas comarcales de Vigo, Mondariz y Salvaterra.',
            paragraph2:
              'Acceso cómodo a pie desde las principales paradas de autobús de Ponteareas.',
          },
          {
            icon: 'map-pin',
            title: 'A Pie por Ponteareas',
            paragraph1:
              'En pleno casco urbano y área comercial, accesible a pie desde las principales calles peatonales y centros educativos.',
            paragraph2: 'Acceso a cota cero a pie de calle, muy cómodo y sin barreras.',
          },
        ],
        gpsTitle: '¿Quieres que tu navegador te guíe hasta la puerta?',
        gpsSubtitle: 'Coordenadas GPS: 42.17522, -8.507028 · C/ Argentina, 4, Ponteareas',
      }}
      faqSection={{
        title: 'Preguntas Frecuentes sobre el Punto Arregla2 en Ponteareas',
        subtitle:
          'Todo lo que necesitas saber para entregar tus prendas o encargar arreglos de costura en O Condado.',
        items: faqItems,
      }}
      closingSection={{
        eyebrow: 'La tecnología de Mimos con la atención cercana de Arregla2',
        title: 'Cuidado textil profesional y taller de costura en Ponteareas (O Condado)',
        description:
          'En Arregla2 (C/ Argentina, 4) dispones del servicio conjunto de costura in situ y los procesos de tintorería e higienización de Tintorería Mimos con la comodidad de estar en tu propia localidad.',
        whatsappLabel: 'Consultar ahora con Mimo',
        ositoSrc: '/images/ositos/osito-costura.webp',
      }}
    />
  );
};
