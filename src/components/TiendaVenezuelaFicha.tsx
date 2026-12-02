import React from 'react';
import {
  REGISTROS_PUNTOS,
  PuntoRegistro,
  buildGoogleMapsUrl,
  buildMimoWhatsAppUrl,
  STORE_GOOGLE_RATINGS,
  STORE_GOOGLE_REVIEWS,
} from '../data/mimosData';
import { getStoreStatusById } from '../utils/storeStatus';
import { EstablishmentSheet } from './EstablishmentSheet';

interface TiendaVenezuelaFichaProps {
  onNavigate?: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  isModal?: boolean;
  onClose?: () => void;
}

export const TiendaVenezuelaFicha: React.FC<TiendaVenezuelaFichaProps> = ({
  onNavigate,
  isModal = false,
  onClose,
}) => {
  const punto: PuntoRegistro =
    REGISTROS_PUNTOS.find((p: PuntoRegistro) => p.id === 'rua-venezuela') ??
    REGISTROS_PUNTOS[0];

  const storeStatus = getStoreStatusById('rua-venezuela');
  const whatsappUrl = buildMimoWhatsAppUrl(
    'Hola, Mimo. Quiero hacer una consulta sobre la tienda propia de Mimos Venezuela (Rúa de Venezuela, 29, Entreplanta, Vigo).'
  );
  const mapsUrl = buildGoogleMapsUrl(punto);

  const ratingRecord = STORE_GOOGLE_RATINGS['rua-venezuela'];
  const ratingDisplay =
    ratingRecord.ratingValue != null
      ? ratingRecord.ratingValue.toFixed(1).replace('.', ',')
      : '4,4';
  const reviewCountText =
    ratingRecord.reviewCount != null
      ? `${ratingRecord.reviewCount} reseñas en Google`
      : 'Reseñas reales en Google';

  return (
    <EstablishmentSheet
      onNavigate={onNavigate}
      isModal={isModal}
      onClose={onClose}
      storeId={punto.id}
      modalLabel="Ficha de Tienda Propia · Mimos Venezuela"
      establishmentKindLabel="Tienda Propia Mimos · Taller In Situ"
      heroEyebrow="Sede Centro · Santiago de Vigo"
      isOpen={storeStatus.isOpen}
      statusText={storeStatus.statusText}
      pageTitle="Tintorería y Costura Mimos Venezuela (Centro de Vigo)"
      modalTitle="Mimos Venezuela"
      subtitle="Tintorería, Lavandería y Taller Propio de Costura"
      lightboxSubtitle="Tienda Propia Mimos · Santiago de Vigo"
      fallbackIcon="store"
      photos={[
        {
          id: 'fachada',
          buttonLabel: '1. Portal nº 29 & Cartel',
          url: '/images/mimos-venezuela/fachada-portal-mimos-venezuela-vigo.webp',
          width: 1000,
          height: 746,
          titulo: 'Portal en Rúa de Venezuela, 29 y Señalización Mimos',
          subtitulo:
            'Cartel azul de Tintorería Arreglos Mimos en la acera junto al portal nº 29 y placa oficial azul MIMOS indicando acceso a la entreplanta.',
          tag: 'Portal nº 29 · Entreplanta',
          detalle:
            'Acceso en Rúa de Venezuela, 29 (Santiago de Vigo), señalizado en fachada y acera para entrar directamente hacia la entreplanta.',
        },
        {
          id: 'interior',
          buttonLabel: '2. Taller & Probador',
          url: '/images/mimos-venezuela/interior-taller-mimos-venezuela-vigo.webp',
          width: 1200,
          height: 896,
          titulo: 'Interior: Taller de Costura In Situ, Probador y Mostrador',
          subtitulo:
            'Máquina de coser industrial en tienda, espejo probador para toma de medidas exacta y mostrador de atención al público.',
          tag: 'Taller In Situ & Probador',
          detalle:
            'Espacio luminoso preparado para probar tus prendas en tienda, marcar bajos o entalles al momento y entregar tus encargos en mostrador.',
        },
        {
          id: 'calle',
          buttonLabel: '3. Rúa Venezuela & Parking',
          url: '/images/mimos-venezuela/calle-senalizacion-mimos-venezuela-vigo.webp',
          width: 960,
          height: 716,
          titulo: 'Entorno Rúa de Venezuela y Parking Subterráneo Enfrente',
          subtitulo:
            'Perspectiva desde la acera de la tienda frente al acceso del aparcamiento de pago Parking Venezuela (nº 34–36), en pleno Santiago de Vigo.',
          tag: 'Entorno & Parking Enfrente',
          detalle:
            'Ubicación céntrica a pocos pasos de El Corte Inglés, Gran Vía y Urzáiz, con parking subterráneo de pago justo cruzando la calle.',
        },
      ]}
      reviewsJumpAnchor={{
        targetId: 'resenas-venezuela',
        label: `${ratingDisplay} · ${reviewCountText} · Leer opiniones`,
      }}
      addressNode={
        <>
          <strong>Rúa de Venezuela, 29, Entreplanta</strong>, Santiago de Vigo, 36203 Vigo
          (Pontevedra).
        </>
      }
      quickInfoBox={[
        {
          icon: 'store',
          content: (
            <>
              <strong>Cómo encontrarnos:</strong> Busca el cartel azul en la acera y la placa oficial{' '}
              <strong>MIMOS</strong> junto al portal del nº 29 para subir a la entreplanta.
            </>
          ),
        },
        {
          icon: 'car',
          content: (
            <>
              <strong>Parking justo enfrente:</strong> Aparcamiento subterráneo de pago{' '}
              <strong>Parking Venezuela</strong> (nº 34–36), justo cruzando la calle frente al nº 29.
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
      shareUrlPath="/tienda-mimos-venezuela-vigo"
      shareButtonTitle="Copiar enlace directo de la tienda"
      highlightsSectionAriaLabel="Ventajas y características de Mimos Venezuela"
      highlights={[
        {
          icon: 'scissors',
          title: 'Taller Propio In Situ',
          description:
            'Máquina industrial y espejo probador en tienda para marcar bajos y entalles exactos.',
        },
        {
          icon: 'car',
          title: 'Parking Enfrente',
          description:
            'Parking subterráneo de pago justo enfrente (Rúa de Venezuela 34–36) para bultos cómodos.',
        },
        {
          icon: 'footprints',
          title: 'Pleno Centro de Vigo',
          description: 'A pocos minutos a pie de El Corte Inglés, Gran Vía y Rúa de Urzáiz.',
        },
        {
          icon: 'shield',
          title: 'Atención Directa Mimos',
          description: 'Resguardo oficial numerado, tarifas de tienda propia y trato personalizado.',
        },
      ]}
      scheduleTitle="Horario de Atención al Público"
      scheduleSubtitle="Atención presencial de lunes a viernes"
      scheduleRows={[
        {
          day: 'Lunes a Viernes',
          note: 'Horario partido de centro',
          hours: ['09:30 – 13:30', '16:30 – 19:30'],
        },
        {
          day: 'Sábados',
          note: 'Esta tienda no abre los sábados',
          hours: ['Cerrado'],
          muted: true,
        },
        {
          day: 'Domingos y Festivos',
          note: 'Descanso del personal',
          hours: ['Cerrado'],
          muted: true,
        },
      ]}
      saturdayAltNotice={
        <>
          <strong className="text-[#002147]">¿Necesitas venir un sábado por la mañana?</strong>{' '}
          Atendemos los sábados en{' '}
          <a
            href="/tienda-mimos-gregorio-espino-vigo"
            onClick={(e) => {
              onClose?.();
              onNavigate?.('/tienda-mimos-gregorio-espino-vigo', e);
            }}
            className="font-semibold text-[#0C65A1] underline"
          >
            Gregorio Espino 42 (09:30–13:00)
          </a>{' '}
          y{' '}
          <a
            href="/tienda-mimos-navia-vigo"
            onClick={(e) => {
              onClose?.();
              onNavigate?.('/tienda-mimos-navia-vigo', e);
            }}
            className="font-semibold text-[#0C65A1] underline"
          >
            Sede Central Navia (10:00–13:30)
          </a>
          .
        </>
      }
      scheduleFooterNotes={[
        {
          type: 'payment',
          content: (
            <>
              <strong>Métodos de pago:</strong> Tarjeta bancaria (contactless) y Efectivo.
            </>
          ),
        },
        {
          type: 'alert',
          content: (
            <>
              <strong>Aviso importante:</strong> En la tienda de Venezuela{' '}
              <strong>no se acepta Bizum</strong>.
            </>
          ),
        },
        {
          type: 'receipt',
          content: (
            <>
              <strong>Resguardo oficial:</strong> Entrega siempre con ticket de depósito
              garantizado.
            </>
          ),
        },
      ]}
      atelierPanel={{
        icon: 'scissors',
        title: 'Taller Propio de Costura In Situ',
        subtitle: 'Maquinaria industrial y probador en la tienda de Rúa de Venezuela, 29',
        badgeLabel: 'Probador en Tienda',
        description: (
          <>
            En <strong>Mimos Venezuela</strong> no solo recogemos tus encargos: disponemos de{' '}
            <strong>probador con espejo y taller de costura propio en la propia entreplanta</strong>{' '}
            para tomarte medidas en directo y ajustar tus prendas con precisión. Si además necesitas
            algún trabajo especial de piel o bordado personalizado, lo coordinamos en red interna
            con nuestra tienda taller de Gregorio Espino 42.
          </>
        ),
        items: [
          {
            title: 'Bajos y bastillas a medida',
            description:
              'Pantalones vaqueros o de vestir, faldas, vestidos y abrigos marcados en el probador.',
          },
          {
            title: 'Cambio de cremalleras y botones',
            description:
              'Sustitución y reparación en abrigos, anoraks, pantalones, faldas y prendas de uso diario.',
          },
          {
            title: 'Estrechar, ensanchar y cinturas',
            description:
              'Entalles en americanas, camisas, vestidos y ajustes de cintura para un calce exacto.',
          },
          {
            title: 'Arreglos de prendas delicadas',
            description:
              'Repaso cuidadoso en vestidos de fiesta, ceremonia y tejidos ligeros en taller.',
          },
          {
            title: 'Zurcidos, descosidos y rotos',
            description:
              'Reparación de costuras abiertas, forros sueltos y pequeñas roturas en prendas de vestir.',
          },
          {
            title: 'Limpieza + arreglo en un viaje',
            description:
              'Dejas la prenda en el centro y combinamos costura in situ con tintorería o planchado.',
          },
        ],
        footer: {
          kind: 'link',
          text: '¿Quieres consultar todo el catálogo de arreglos de costura Mimos?',
          linkHref: '/arreglos-de-ropa-vigo',
          linkLabel: 'Ver sección completa de Arreglos de Ropa',
        },
      }}
      servicesSection={{
        kicker: 'Catálogo de Tienda Propia',
        verifiedLabel: '100% Confirmado en Rúa de Venezuela, 29',
        title: 'Todos los Servicios de Tintorería y Lavandería en Mimos Venezuela',
        intro:
          'Recepción directa en mostrador en el centro de Vigo para particulares, profesionales y pequeños comercios, con la garantía de nuestra planta central en Navia y costura in situ.',
        cards: [
          {
            icon: 'shirt',
            title: 'Tintorería y Cuidado de Trajes',
            description:
              'Tratamiento específico según etiqueta para trajes de sastre, americanas, abrigos de paño, sedas, prendas delicadas y vestidos de ceremonia o fiesta.',
            bullets: [
              'Revisión previa de manchas y fibras en mostrador',
              'Planchado profesional con vapor y entrega en percha',
            ],
          },
          {
            icon: 'layers',
            title: 'Edredones Nórdicos y Hogar',
            description:
              'Lavado en gran formato y secado completo anti-humedad para edredones de plumón natural y fibra sintética, mantas, colchas, cortinas y fundas desenfundables.',
            bullets: [
              'Secado controlado sin apelmazar el relleno',
              'Sin pedido mínimo y fácil bajada desde Parking Venezuela',
            ],
          },
          {
            icon: 'car',
            title: 'Punto Receptor de Alfombras',
            description:
              'Recepción de alfombras de lana, sintéticas, pelo largo o kilims en el centro de Vigo, con gestión mediante taller especialista colaborador.',
            bullets: [
              'Higienización, lavado y secado controlado',
              'Opción de envío a domicilio al terminar con Mimo',
            ],
          },
          {
            icon: 'clock',
            title: 'Colada Familiar & Solo Planchado',
            description:
              'Servicio atendido para tu ropa de diario (lavar y doblar, lavar y planchar o modalidad combinada por prenda) y solo planchado de camisas en percha o dobladas.',
            bullets: [
              '100% atendida por nuestro equipo, sin monedas',
              'Acabado de plancha sin brillos listo para armario',
            ],
          },
          {
            icon: 'shield',
            title: 'Plumíferos, Anoraks y Prendas de Abrigo',
            description:
              'Lavado cuidadoso de plumíferos, parkas, cazadoras técnicas y jerséis delicados lavables en agua en nuestra planta de Navia, devolviendo soltura al relleno.',
            bullets: [
              'Sin suavizantes que apelmazan el plumón natural',
              'Secado profundo frente a la humedad de Vigo',
            ],
          },
          {
            icon: 'truck',
            title: 'Entrega a Domicilio en Vigo',
            description:
              '¿Dejas tus prendas en Rúa de Venezuela 29 aprovechando un recado en el centro y prefieres que te las acerquemos luego a casa o al despacho? Consúltalo con Mimo.',
            bullets: [
              'Franjas concertadas por WhatsApp con Mimo',
              'Muy cómodo para nórdicos, alfombras o varios trajes',
            ],
          },
        ],
      }}
      reviewsCarousel={{
        id: 'resenas-venezuela',
        title: 'Opiniones reales en Mimos Venezuela',
        subtitle:
          'Lo que valoran nuestros clientes del trato cercano, probador y servicio de costura y tintorería en Rúa de Venezuela, 29.',
        reviews: STORE_GOOGLE_REVIEWS['rua-venezuela'],
        ratingValue: ratingRecord.ratingValue,
        ratingDisplay,
        reviewCountLabel: reviewCountText,
        googleReviewsHref:
          ratingRecord.googleMapsUrl ||
          'https://maps.app.goo.gl/5J2kjhdMZqPEPPY38',
        writeReviewHref: ratingRecord.writeReviewUrl,
        trackAriaLabel: 'Carrusel de reseñas reales de Mimos Venezuela en Google',
      }}
      planningSection={{
        eyebrow: 'Planificación Real en Mostrador',
        title: 'Cómo Funcionan los Plazos y la Valoración en Mimos Venezuela',
        rightNote: 'Confirmación directa al revisar la prenda',
        cards: [
          {
            title: 'Costura y arreglos in situ',
            description:
              'Tomamos medidas en el probador de Rúa de Venezuela 29 y te confirmamos el día exacto de recogida en el resguardo según la complejidad del arreglo y la carga del taller.',
          },
          {
            title: 'Tintorería, lavandería y colada',
            description:
              'Revisamos cada etiqueta contigo en mostrador antes de cursar el encargo hacia nuestra planta de Navia. Para orientación previa o fechas límite, escríbenos por WhatsApp antes de venir.',
          },
          {
            title: 'Edredones y alfombras',
            description:
              'Plazos adaptados al secado completo sin humedad y al volumen de cada pieza. Sin pedido mínimo al entregar en mostrador y opción de envío a domicilio al finalizar.',
          },
        ],
      }}
      directionsSection={{
        eyebrow: 'Acceso y Aparcamiento en el Centro',
        title: 'Cómo Llegar a Mimos Venezuela (Rúa de Venezuela, 29)',
        intro:
          'En pleno Santiago de Vigo, entre Gran Vía y Rúa de Urzáiz, con aparcamiento público de pago justo enfrente del portal.',
        cards: [
          {
            icon: 'car',
            title: 'Parking Justo Enfrente',
            paragraph1: (
              <>
                Justo enfrente de la tienda tienes el aparcamiento subterráneo de pago{' '}
                <strong>Parking Venezuela</strong> (Rúa de Venezuela, 34–36).
              </>
            ),
            paragraph2:
              'Resulta muy práctico si vienes en coche con trajes, varios abrigos, edredones nórdicos o alfombras sin tener que buscar sitio por el centro.',
          },
          {
            icon: 'store',
            title: 'Portal nº 29 · Entreplanta',
            paragraph1: (
              <>
                Verás nuestro <strong>cartel azul «Tintorería Arreglos Mimos»</strong> en la acera
                señalando hacia el portal del nº 29 y la placa azul <strong>MIMOS</strong> junto a
                la entrada.
              </>
            ),
            paragraph2:
              'Sube a la entreplanta y accederás directamente a nuestro mostrador y taller de costura.',
          },
          {
            icon: 'map-pin',
            title: 'A Pie desde el Centro',
            paragraph1: (
              <>
                Situada en el tramo céntrico de Rúa de Venezuela, a pocos minutos caminando de{' '}
                <strong>El Corte Inglés, Gran Vía, Urzáiz y Príncipe</strong>.
              </>
            ),
            paragraph2:
              'Bien comunicada con paradas de autobús urbano Vitrasa en Gran Vía y Urzáiz.',
          },
        ],
        gpsTitle: '¿Quieres que tu navegador te guíe hasta el nº 29?',
        gpsSubtitle:
          'Coordenadas GPS: 42.233117, -8.720276 · Rúa de Venezuela, 29, Entreplanta, 36203 Vigo',
      }}
      faqSection={{
        title: 'Preguntas Frecuentes sobre Mimos Venezuela (Rúa de Venezuela, 29)',
        subtitle:
          'Acceso a la entreplanta, horarios, formas de pago (sin Bizum), parking y taller de costura.',
        items: [
          {
            question: '¿Dónde está exactamente la tienda y cómo se entra a la entreplanta?',
            answer:
              'Estamos en Rúa de Venezuela, 29, Entreplanta (Santiago de Vigo, 36203 Vigo), a pocos minutos a pie de El Corte Inglés, Gran Vía y Urzáiz. En la acera verás nuestro cartel azul de Tintorería Arreglos Mimos junto al árbol y, al lado de la puerta del portal, la placa azul oficial de MIMOS que te guía hacia la entreplanta.',
          },
          {
            question: '¿Cuál es el horario de Mimos Venezuela? ¿Abrís los sábados?',
            answer:
              'Atendemos de lunes a viernes de 09:30 a 13:30 y de 16:30 a 19:30. Los sábados, domingos y festivos esta tienda permanece cerrada. Si necesitas venir un sábado por la mañana, nuestras tiendas propias de Navia (10:00–13:30) y Gregorio Espino 42 (09:30–13:00) sí abren.',
          },
          {
            question: '¿Tenéis taller propio de costura y probador en la tienda de Venezuela?',
            answer:
              'Sí. Contamos con taller propio de costura in situ con máquina industrial y espejo probador para tomar la medida exacta de bajos, estrechar o ensanchar prendas, cambiar cremalleras y ajustar vestidos o pantalones directamente en tienda.',
          },
          {
            question: '¿Qué métodos de pago aceptáis en Mimos Venezuela? ¿Aceptáis Bizum?',
            answer:
              'En nuestra tienda de Rúa de Venezuela 29 aceptamos pago con tarjeta bancaria (contactless) y en efectivo. No se acepta Bizum en este establecimiento. Entregamos siempre tu resguardo oficial de depósito.',
          },
          {
            question: '¿Dónde puedo aparcar si vengo en coche al centro con edredones o alfombras?',
            answer:
              'Justo enfrente de nuestro portal se encuentra el aparcamiento subterráneo de pago Parking Venezuela (accesos en Rúa de Venezuela 34–36), muy práctico para bajar prendas de abrigo, trajes, edredones o alfombras sin dar vueltas por el centro.',
          },
          {
            question: '¿Necesito pedir cita previa o puedo pedir entrega a domicilio después?',
            answer:
              'No hace falta cita previa para entregar o probar prendas en horario de apertura. Y si tras dejar tu encargo en Rúa de Venezuela 29 prefieres recibirlo limpio en tu casa u oficina de Vigo, puedes coordinar la entrega a domicilio con Mimo por WhatsApp.',
          },
        ],
      }}
      closingSection={{
        eyebrow: 'Tienda propia Mimos en el centro de Vigo',
        title: 'Costura in situ y cuidado textil de confianza en Rúa de Venezuela, 29',
        description: (
          <>
            En nuestra entreplanta de <strong>Rúa de Venezuela, 29</strong> combinamos taller propio
            de arreglos con la atención directa de Tintorería Mimos. Trae tu prenda, pruébate el
            largo al momento o envíanos una foto por WhatsApp antes de desplazarte.
          </>
        ),
        whatsappLabel: 'Consultar ahora con Mimo',
        ositoSrc: '/images/ositos/osito-costura.webp',
      }}
    />
  );
};
