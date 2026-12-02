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

interface PuntoTelasMasFichaProps {
  onNavigate?: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  isModal?: boolean;
  onClose?: () => void;
}

export const PuntoTelasMasFicha: React.FC<PuntoTelasMasFichaProps> = ({
  onNavigate,
  isModal = false,
  onClose,
}) => {
  const punto: PuntoRegistro =
    REGISTROS_PUNTOS.find((p: PuntoRegistro) => p.id === 'punto-o-porrino') ||
    REGISTROS_PUNTOS[3];

  const storeStatus = getStoreStatusById('punto-o-porrino');
  const whatsappUrl = buildMimoWhatsAppUrl(
    'Hola, Mimo. Quiero hacer una consulta sobre el punto colaborador de Telas y Más en O Porriño (Rúa Manuel Rodríguez, 30).'
  );
  const mapsUrl = buildGoogleMapsUrl(punto);

  const faqItems = (
    ZONAS_SEO_LOCAL.find((z) => z.url === '/zonas/o-porrino')?.preguntasFrecuentes ?? []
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
      establishmentKindLabel="Punto Colaborador Mimos · Taller Propio del Colaborador"
      heroEyebrow="Punto Colaborador Oficial · O Porriño"
      isOpen={storeStatus.isOpen}
      statusText={storeStatus.statusText}
      pageTitle="Tintorería, lavandería y costura Mimos en O Porriño (Telas y Más)"
      modalTitle="Telas y Más (O Porriño)"
      subtitle="Punto colaborador independiente de recepción y recogida Mimos · Taller de costura propio del establecimiento"
      lightboxSubtitle="Punto Colaborador Oficial Mimos · O Porriño"
      fallbackIcon="handshake"
      photos={[
        {
          id: 'fachada',
          buttonLabel: '1. Fachada & Rótulo',
          url: '/images/telas-mas/fachada-telas-mas-o-porrino.webp',
          width: 1024,
          height: 572,
          titulo: 'Fachada Principal y Rótulo Oficial',
          subtitulo: 'Rótulo comercial Telas y Más en Rúa Manuel Rodríguez, 30 (O Porriño).',
          tag: 'Fachada Principal',
          detalle:
            'Entrada a cota cero en pleno centro comercial de O Porriño. Punto colaborador oficial de Tintorería Mimos con recepción directa de prendas.',
        },
        {
          id: 'interior',
          buttonLabel: '2. Mostrador & Telas',
          url: '/images/telas-mas/interior-taller-telas-mas-o-porrino.webp',
          width: 1024,
          height: 572,
          titulo: 'Interior: Mostrador de Atención y Telas',
          subtitulo:
            'Mostrador de recepción de prendas, amplia variedad de telas y taller propio de costura.',
          tag: 'Taller In Situ & Mostrador',
          detalle:
            'Espacio especializado en confección y tejidos donde se revisan tus prendas y se coordinan los tratamientos con la central de Mimos en Vigo.',
        },
        {
          id: 'exterior',
          buttonLabel: '3. Exterior & Acceso',
          url: '/images/telas-mas/escaparate-calle-telas-mas-o-porrino.webp',
          width: 1024,
          height: 572,
          titulo: 'Perspectiva Exterior y Entrada Peatonal',
          subtitulo: 'Escaparate y acceso en la zona comercial céntrica de O Porriño.',
          tag: 'Acceso y Calle Comercial',
          detalle:
            'Ubicación peatonal cómoda y accesible para dejar o recoger prendas en tus desplazamientos cotidianos por O Porriño sin desplazarte a Vigo.',
        },
      ]}
      addressNode={
        <>
          <strong>Rúa Manuel Rodríguez, 30, bajo</strong>, 36400 O Porriño (Pontevedra).
        </>
      }
      quickInfoBox={[
        {
          icon: 'car',
          content: (
            <>
              <strong>Aparcamiento & Acceso:</strong> En pleno centro de O Porriño (zona peatonal y
              comercial). Aparcamientos públicos cercanos y parada breve en calles adyacentes para
              carga y descarga.
            </>
          ),
        },
        {
          icon: 'store',
          content: (
            <>
              <strong>Entorno:</strong> Eje comercial céntrico de O Porriño, a pocos minutos a pie
              de la Casa Consistorial y de la Plaza de Antonio Palacios.
            </>
          ),
        },
      ]}
      whatsappUrl={whatsappUrl}
      whatsappButtonLabel="WhatsApp con Mimo"
      phoneHref={`+34${punto.telefono}`}
      phoneDisplay={punto.telefonos_mostrados}
      mapsUrl={mapsUrl}
      mapsButtonLabel="Cómo llegar (Ruta GPS en Google Maps)"
      shareUrlPath="/zonas/o-porrino"
      shareButtonTitle="Copiar enlace directo de la tienda"
      highlightsSectionAriaLabel="Ventajas y características de Telas y Más O Porriño"
      highlights={[
        {
          icon: 'scissors',
          title: 'Taller Propio In Situ',
          description:
            'Modistería y costura en la tienda con maquinaria para bajos exprés (preguntando antes disponibilidad en taller) y composturas.',
        },
        {
          icon: 'handshake',
          title: 'Punto Oficial Mimos',
          description:
            'Recepción oficial de tintorería y edredones (a nuestra central en Vigo) y alfombras (con taller especialista).',
        },
        {
          icon: 'sparkles',
          title: 'Aviso por WhatsApp',
          description:
            'Te avisamos por WhatsApp cuando tus prendas regresen listas al punto.',
        },
        {
          icon: 'shield',
          title: 'Garantía y Confianza',
          description:
            'Resguardo oficial numerado, trazabilidad de piezas y el cariño de la marca Mimos.',
        },
      ]}
      scheduleTitle="Horario de Atención al Público"
      scheduleSubtitle="Atención directa en mostrador"
      scheduleRows={[
        {
          day: 'Lunes a Viernes',
          note: 'Jornada completa partida',
          hours: ['10:00 – 13:30', '17:00 – 20:30'],
        },
        {
          day: 'Sábados',
          note: 'Mañanas',
          hours: ['10:00 – 13:30'],
        },
        {
          day: 'Domingos y Festivos',
          note: 'Descanso del personal',
          hours: ['Cerrado'],
          muted: true,
        },
      ]}
      scheduleFooterNotes={[
        {
          type: 'payment',
          content: (
            <>
              <strong>Cobro disponible:</strong> Tarjeta y Efectivo (consulta en el establecimiento
              colaborador otros medios disponibles).
            </>
          ),
        },
        {
          type: 'receipt',
          content: (
            <>
              <strong>Resguardo oficial:</strong> Entrega con ticket de depósito garantizado.
            </>
          ),
        },
      ]}
      atelierPanel={{
        icon: 'scissors',
        title: 'Taller Propio de Modistería & Costura In Situ',
        subtitle: 'Maquinaria y profesionales de costura en la propia tienda de Telas y Más',
        badgeLabel: 'Servicio Exprés (bajo consulta)',
        description: (
          <>
            En <strong>Telas y Más (O Porriño)</strong> dispones de una ventaja única: taller propio
            in situ de costura y composturas, con probador y toma de medidas directa, combinado con el
            servicio integral de tintorería y lavandería de Mimos sin necesidad de viajar a Vigo.
          </>
        ),
        items: [
          {
            title: 'Bajos de pantalón exprés',
            description:
              'Vaquero (acabado original), traje (invisible) o casual; pregunta primero en taller si es posible según carga.',
          },
          {
            title: 'Cambio de cremalleras',
            description: 'Metálicas, espiral e invisibles en abrigos, chaquetas, faldas y anoraks.',
          },
          {
            title: 'Ajuste de vestidos y trajes',
            description:
              'Entallar silueta, estrechar costados, subir tirantes y ajustar hombros.',
          },
          {
            title: 'Venta experta de telas',
            description: 'Amplio catálogo de telas por metros, retales y asesoramiento en costura.',
          },
          {
            title: 'Cortinas, estores y hogar',
            description:
              'Confección a medida, corte de altura, cinta fruncidora y dobladillos.',
          },
          {
            title: 'Zurcidos y composturas',
            description: 'Reparación de descosidos, rotos, botones, corchetes y refuerzos.',
          },
        ],
        footer: {
          kind: 'link',
          text: '¿Quieres ver todas las prendas y soluciones de costura?',
          linkHref: '/arreglos-de-ropa-vigo',
          linkLabel: 'Ver sección completa de Arreglos de Ropa',
          closeModalOnNavigate: true,
        },
      }}
      servicesSection={{
        kicker: 'Catálogo de Mostrador',
        verifiedLabel: '100% Confirmado en O Porriño',
        title: 'Todos los Servicios de Tintorería y Lavandería en Telas y Más',
        intro:
          'Recepción directa en mostrador para particulares, familias, profesionales y empresas de O Porriño y comarca de A Louriña. Sin esperas y con asesoramiento técnico personalizado.',
        cards: [
          {
            icon: 'shirt',
            title: 'Tintorería y Limpieza en Seco',
            description:
              'Tratamiento especializado para trajes de caballero y sastre, americanas, abrigos de paño, lanas nobles, gabardinas y vestidos de fiesta, comunión y novias con pedrería delicada.',
            bullets: [
              'Desmanchado artesanal previo a mano en central',
              'Planchado con prensa de vapor y entrega en percha',
            ],
          },
          {
            icon: 'layers',
            title: 'Edredones Nórdicos y Mantas',
            description:
              'Lavado e higienización térmica de edredones de plumón, pluma natural y fibras sintéticas. Secado controlado para devolver el volumen mullido original sin apelmazar el relleno.',
            bullets: [
              'Tratamiento bactericida y antiácaros higiénico',
              'Secado completo antihumedad y embolsado limpio listo para entregar',
            ],
          },
          {
            icon: 'car',
            title: 'Punto Receptor de Alfombras',
            description:
              'Recepción directa de alfombras de lana, seda, fibras sintéticas, pelo largo y kilims. Medición exacta en el mostrador y gestión con taller especialista colaborador.',
            bullets: [
              'Desempolvado mecánico profundo y lavado plano',
              'Dejas tu alfombra en O Porriño sin desplazarte a Vigo',
            ],
          },
          {
            icon: 'clock',
            title: 'Colada Familiar & Planchado',
            description:
              'Ahorra tiempo semanal con nuestro servicio atendido de lavado, secado, doblado y planchado para ropa diaria, toallas y sábanas, además de camisas en percha.',
            bullets: [
              'Camisas en percha con funda o dobladas para viaje',
              'Valoración transparente según volumen y modalidad',
            ],
          },
          {
            icon: 'scissors',
            title: 'Taller de Modistería & Costura',
            description:
              'Servicio directo de arreglos en la propia tienda de O Porriño: bajos de pantalón, cremalleras, composturas, arreglos de trajes y venta de tejidos y telas al corte.',
            bullets: [
              'Toma de medidas in situ y probador en tienda',
              'Arreglos rápidos y acabado profesional garantizado',
            ],
          },
          {
            icon: 'truck',
            title: 'Coordinación de Entrega a Domicilio',
            description:
              '¿Prefieres dejar tus prendas en Telas y Más pero que te las llevemos a casa cuando estén listas? Podemos coordinar la entrega en cualquier dirección de O Porriño o Vigo con nuestro furgón.',
            bullets: [
              'Franjas horarias concertadas por WhatsApp',
              'Ideal para alfombras o lotes de ropa de invierno',
            ],
          },
        ],
      }}
      planningSection={{
        eyebrow: 'Operativa Transparente',
        title: 'Qué Tratamos en Telas y Más y Cómo Se Gestiona Cada Encargo',
        rightNote: 'Plazo exacto confirmado en mostrador o por WhatsApp según prenda y ruta',
        columns: {
          col1: 'Servicio / Tipo de Prenda',
          col2: 'Dónde se procesa',
          col3: 'Modalidad',
          col4: 'Detalle Operativo',
        },
        rows: [
          {
            service: 'Bajos de pantalón y ajustes de costura',
            primaryValue: 'Taller in situ en Telas y Más',
            badgeText: 'En la propia tienda',
            badgeTone: 'success',
            detail: 'Toma de medidas, probador y confección directa en el taller de Telas y Más.',
          },
          {
            service: 'Trajes de chaqueta, americanas y vestidos',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Ruta oficial Mimos',
            badgeTone: 'info',
            detail: 'Desmanchado a mano, limpieza según etiqueta y planchado en central.',
          },
          {
            service: 'Edredones nórdicos, mantas y cortinas',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Ruta oficial Mimos',
            badgeTone: 'info',
            detail: 'Lavado de gran capacidad y secado lento para esponjar plumón y fibras.',
          },
          {
            service: 'Limpieza e higienizado de alfombras',
            primaryValue: 'Taller especialista colaborador',
            secondaryText: 'Recepción en O Porriño',
            detail: 'Medición en mostrador; desempolvado, lavado en plano y secado controlado.',
          },
          {
            service: 'Colada familiar y camisas semanales',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Ruta oficial Mimos',
            badgeTone: 'info',
            detail: 'Lavado higienizante, secado completo y doblado o planchado en percha.',
          },
          {
            service: 'Prendas de piel, cuero, ante y peletería',
            primaryValue: 'Taller especialista colaborador',
            secondaryText: 'Valoración previa',
            detail: 'Nutrición, tratamiento artesanal y plazo propio confirmado tras revisar la pieza.',
          },
        ],
      }}
      directionsSection={{
        eyebrow: 'Accesibilidad y Transporte',
        title: 'Cómo Llegar a Telas y Más en O Porriño',
        intro:
          'Ubicación céntrica en Rúa Manuel Rodríguez, 30, en el corazón comercial de O Porriño, con accesos sencillos tanto a pie como en vehículo o transporte interurbano.',
        cards: [
          {
            icon: 'car',
            title: 'En Coche Particular',
            paragraph1:
              'Dispones de aparcamientos públicos y zonas de estacionamiento en el entorno comercial del centro urbano de O Porriño.',
            paragraph2:
              'Ideal para acercar alfombras o lotes de ropa con paradas breves de carga y descarga en vías adyacentes.',
          },
          {
            icon: 'bus',
            title: 'En Autobús y Tren',
            paragraph1:
              'Líneas regulares de autobús interurbano que conectan Vigo, Mos, Tui y Salceda con el centro de O Porriño.',
            paragraph2:
              'Estación de tren y paradas de autobús en el entorno céntrico de O Porriño, accesibles a pie.',
          },
          {
            icon: 'map-pin',
            title: 'A Pie por el Centro',
            paragraph1: (
              <>
                En plena <strong>Rúa Manuel Rodríguez</strong>, la arteria peatonal y comercial más
                viva de O Porriño.
              </>
            ),
            paragraph2:
              'Entrada sin barreras arquitectónicas a cota cero, accesible con carritos de compra o personas con movilidad reducida.',
          },
        ],
        gpsTitle: '¿Quieres que tu navegador te guíe hasta la puerta?',
        gpsSubtitle: 'Coordenadas GPS: 42.15916, -8.621138 · Rúa Manuel Rodríguez, 30, O Porriño',
      }}
      faqSection={{
        title: 'Preguntas Frecuentes sobre el Punto Telas y Más en O Porriño',
        subtitle:
          'Todo lo que necesitas saber antes de entregar tus prendas o encargar arreglos de costura.',
        items: faqItems,
        bottomCrossLink: {
          leadBold: '¿Vives en Mos?',
          text: 'Mos no cuenta con punto físico propio; puedes entregar sin pedido mínimo aquí en O Porriño o solicitar ruta a domicilio.',
          href: '/zonas/mos',
          label: 'Ver servicio en Mos',
        },
      }}
      closingSection={{
        eyebrow: 'La tecnología de Mimos con la atención cercana de Telas y Más',
        title: 'Cuidado textil profesional y taller de costura en O Porriño',
        description:
          'En Telas y Más (Rúa Manuel Rodríguez, 30) dispones de la experiencia combinada de modistería in situ y los procesos de tintorería e higienización más avanzados de Galicia, sin necesidad de desplazarte a Vigo.',
        whatsappLabel: 'Consultar ahora con Mimo',
        ositoSrc: '/images/ositos/osito-costura.webp',
      }}
    />
  );
};
