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

interface TiendaGregorioEspinoFichaProps {
  onNavigate?: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  isModal?: boolean;
  onClose?: () => void;
}

export const TiendaGregorioEspinoFicha: React.FC<TiendaGregorioEspinoFichaProps> = ({
  onNavigate,
  isModal = false,
  onClose,
}) => {
  const punto: PuntoRegistro =
    REGISTROS_PUNTOS.find((p: PuntoRegistro) => p.id === 'gregorio-espino') ||
    REGISTROS_PUNTOS[1];

  const storeStatus = getStoreStatusById('gregorio-espino');
  const whatsappUrl = buildMimoWhatsAppUrl(
    'Hola, Mimo. Quiero hacer una consulta sobre la tienda propia de Gregorio Espino (Alcalde Gregorio Espino, 42, Vigo).'
  );
  const mapsUrl = buildGoogleMapsUrl(punto);

  return (
    <EstablishmentSheet
      onNavigate={onNavigate}
      isModal={isModal}
      onClose={onClose}
      storeId={punto.id}
      modalLabel="Ficha de Tienda Propia · Gregorio Espino"
      establishmentKindLabel="Tienda Propia Mimos · Taller In Situ"
      heroEyebrow="Sede O Calvario / Gregorio Espino"
      isOpen={storeStatus.isOpen}
      statusText={storeStatus.statusText}
      pageTitle="Tintorería y Costura Mimos Gregorio Espino (Vigo)"
      modalTitle="Mimos Gregorio Espino"
      subtitle="Tintorería, Lavandería y Taller Propio de Costura"
      lightboxSubtitle="Tienda Propia Mimos · Vigo"
      fallbackIcon="store"
      photos={[
        {
          id: 'fachada',
          buttonLabel: '1. Fachada & Rótulo',
          url: '/images/gregorio-espino/fachada-mimos-gregorio-espino-vigo.webp',
          width: 1200,
          height: 670,
          titulo: 'Fachada Principal y Rótulo Mimos',
          subtitulo:
            'Rótulo azul distintivo Tintorería Lavandería Mimos, toldos amarillos y escaparate luminoso en Gregorio Espino 42.',
          tag: 'Fachada Principal',
          detalle:
            'Entrada a cota cero sin barreras arquitectónicas, con visibilidad completa desde la acera ajardinada de Alcalde Gregorio Espino.',
        },
        {
          id: 'interior',
          buttonLabel: '2. Mostrador & Mascota',
          url: '/images/gregorio-espino/interior-taller-gregorio-espino-vigo.webp',
          width: 1200,
          height: 670,
          titulo: 'Interior: Mostrador de Atención y Oso Mimos',
          subtitulo:
            'Mostrador de recepción de prendas, taller de costura in situ y nuestra entrañable mascota Mimos presidiendo la tienda.',
          tag: 'Taller In Situ & Mostrador',
          detalle:
            'Espacio acondicionado para atención personalizada, depósito y revisión cuidadosa de tejidos, y entrega en percha protegida.',
        },
        {
          id: 'esquina',
          buttonLabel: '3. Esquina Escultor Nogueira',
          url: '/images/gregorio-espino/escaparate-mimos-gregorio-espino-vigo.webp',
          width: 1024,
          height: 572,
          titulo: 'Esquina Rúa do Escultor Nogueira',
          subtitulo:
            'Perspectiva de la esquina con Escultor Nogueira y acceso directo a la zona de carga y descarga de vehículos.',
          tag: 'Acceso y Carga/Descarga',
          detalle:
            'Ubicación ideal para detener el coche unos minutos para dejar alfombras, edredones voluminosos o lotes familiares.',
        },
      ]}
      reviewsJumpAnchor={{
        targetId: 'resenas-gregorio-espino',
        label: 'Opiniones de clientes en Google · Leer reseñas',
      }}
      addressNode={
        <>
          <strong>Rúa do Alcalde Gregorio Espino, 42, bajo</strong> (esquina con Rúa do Escultor
          Nogueira), 36205 Vigo (Pontevedra).
        </>
      }
      quickInfoBox={[
        {
          icon: 'car',
          content: (
            <>
              <strong>Aparcamiento & Descarga:</strong> Zona reservada de carga y descarga justo en
              la esquina de Escultor Nogueira (a 15 metros). Estacionamiento en batería en calles
              colindantes.
            </>
          ),
        },
        {
          icon: 'store',
          content: (
            <>
              <strong>Entorno:</strong> Frente al paseo peatonal ajardinado de Gregorio Espino, a 4
              minutos a pie de la peatonal del Calvario.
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
      shareUrlPath="/tienda-mimos-gregorio-espino-vigo"
      shareButtonTitle="Copiar enlace directo de la tienda"
      highlightsSectionAriaLabel="Ventajas y características de Mimos Gregorio Espino"
      highlights={[
        {
          icon: 'scissors',
          title: 'Taller Propio In Situ',
          description:
            'Modista en tienda con maquinaria industrial para arreglos exprés (bajo consulta) y marcaje directo.',
        },
        {
          icon: 'car',
          title: 'Carga & Descarga Fácil',
          description:
            'Zona reservada a 15 metros en Escultor Nogueira para alfombras o bultos pesados.',
        },
        {
          icon: 'sparkles',
          title: 'Aviso por WhatsApp',
          description:
            'Te avisamos por WhatsApp cuando tus prendas pasen el control de calidad final.',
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
          hours: ['09:30 – 13:30', '16:30 – 20:00'],
        },
        {
          day: 'Sábados',
          note: 'Mañanas',
          hours: ['09:30 – 13:00'],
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
              <strong>Cobro disponible:</strong> Tarjeta y Efectivo (consulta en mostrador otros
              medios disponibles).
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
        subtitle: 'Maquinaria industrial y modista en la propia tienda de Gregorio Espino',
        badgeLabel: 'Servicio Exprés (bajo consulta)',
        description: (
          <>
            A diferencia de puntos que derivan prendas fuera, en{' '}
            <strong>Mimos Gregorio Espino</strong> disponemos de probador para tomar medidas al
            momento y taller directo de confección. Te atendemos para cualquier reparación,
            transformación o ajuste a medida.
          </>
        ),
        items: [
          {
            title: 'Bajos de pantalón exprés',
            description:
              'Vaquero (acabado original), traje (invisible) o deportivo; pregunta antes en taller si es posible según carga.',
          },
          {
            title: 'Cambio de cremalleras',
            description: 'Metálicas, espiral e invisibles en abrigos, faldas, anoraks y mochilas.',
          },
          {
            title: 'Ajuste de vestidos y trajes',
            description:
              'Entallar silueta, estrechar costados, subir tirantes y ajustar hombros.',
          },
          {
            title: 'Especialistas en cuero y piel',
            description: 'Costura reforzada en ante, cuero, cazadoras moteras y bolsos.',
          },
          {
            title: 'Cortinas, estores y hogar',
            description: 'Confección a medida, corte de altura, cinta fruncidora y dobladillos.',
          },
          {
            title: 'Bordados y personalización',
            description: 'Nombres en babis escolares, toallas, batas y uniformes laborales.',
          },
        ],
        footer: {
          kind: 'link',
          text: '¿Quieres ver todas las prendas y soluciones de costura?',
          linkHref: '/arreglos-de-ropa-vigo',
          linkLabel: 'Ver sección completa de Arreglos de Ropa',
        },
      }}
      servicesSection={{
        kicker: 'Catálogo de Mostrador',
        verifiedLabel: '100% Confirmado en Gregorio Espino',
        title: 'Todos los Servicios de Tintorería y Lavandería en la Tienda',
        intro:
          'Recepción directa en mostrador para particulares, familias, profesionales y empresas. Sin esperas y con asesoramiento técnico personalizado.',
        cards: [
          {
            icon: 'shirt',
            title: 'Tintorería y Limpieza en Seco',
            description:
              'Tratamiento especializado para trajes de caballero y sastre, americanas, abrigos de paño, lanas nobles, gabardinas y vestidos de fiesta, comunión y novias con pedrería delicada.',
            bullets: [
              'Desmanchado artesanal previo a mano',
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
              'Secado completo antihumedad y embolsado limpio',
            ],
          },
          {
            icon: 'car',
            title: 'Punto Receptor de Alfombras',
            description:
              'Recepción directa de alfombras de lana, seda, fibras sintéticas, pelo largo y kilims. Medición exacta en el mostrador y gestión con taller especialista colaborador.',
            bullets: [
              'Desempolvado mecánico profundo y lavado plano',
              'Carga y descarga en Escultor Nogueira para tu comodidad',
            ],
          },
          {
            icon: 'clock',
            title: 'Colada Familiar & Planchado',
            description:
              'Ahorra tiempo semanal con nuestro servicio atendido (lavar y doblar, lavar y planchar o combinado) para ropa de uso diario, toallas y sábanas. Planchado profesional de camisas.',
            bullets: [
              'Camisas en percha con funda o dobladas para viaje',
              'Valoración transparente según volumen y modalidad',
            ],
          },
          {
            icon: 'shield',
            title: 'Piel, Cuero y Ante Noble',
            description:
              'Nutrición y reengrase de cazadoras de cuero, abrigos de mouton, ante y serraje. Reparación de desgarros y tintura selectiva para recuperar el color y la flexibilidad natural.',
            bullets: [
              'Peletería artesana con productos libres de solventes agresivos',
              'Tratamiento hidrófugo antimanchas opcional',
            ],
          },
          {
            icon: 'truck',
            title: 'Coordinación de Entrega a Domicilio',
            description:
              '¿Prefieres dejar tus prendas en Gregorio Espino pero que te las llevemos a casa cuando estén listas? Podemos coordinar la entrega en cualquier dirección de Vigo con nuestro furgón.',
            bullets: [
              'Franjas horarias concertadas por WhatsApp',
              'Ideal para alfombras o lotes de ropa de invierno',
            ],
          },
        ],
      }}
      reviewsCarousel={{
        id: 'resenas-gregorio-espino',
        title: 'Opiniones reales en Mimos Gregorio Espino',
        subtitle:
          'Opiniones reales de clientes sobre nuestros arreglos de costura y tintorería en Alcalde Gregorio Espino, 42.',
        reviews: STORE_GOOGLE_REVIEWS['gregorio-espino'],
        googleReviewsHref:
          STORE_GOOGLE_RATINGS['gregorio-espino'].googleMapsUrl ||
          'https://maps.app.goo.gl/ehe9hJDr4bSQfcS59',
        writeReviewHref: STORE_GOOGLE_RATINGS['gregorio-espino'].writeReviewUrl,
        trackAriaLabel: 'Carrusel de reseñas reales de Mimos Gregorio Espino en Google',
      }}
      planningSection={{
        eyebrow: 'Operativa Transparente',
        title: 'Qué Tratamos en Gregorio Espino y Cómo Se Gestiona',
        rightNote: 'Plazo confirmado en mostrador o por WhatsApp según prenda y carga',
        columns: {
          col1: 'Servicio / Tipo de Prenda',
          col2: 'Dónde se procesa',
          col3: 'Modalidad en tienda',
          col4: 'Detalle Operativo',
        },
        rows: [
          {
            service: 'Bajos de pantalón y ajustes sencillos',
            primaryValue: 'Taller in situ (G. Espino 42)',
            badgeText: 'Exprés bajo consulta',
            badgeTone: 'warning',
            detail:
              'Probador en tienda para toma de medida directa; servicio rápido según carga del taller.',
          },
          {
            service: 'Trajes de chaqueta, americanas y vestidos',
            primaryValue: 'Planta Central Mimos (Vigo)',
            badgeText: 'Recepción en tienda',
            badgeTone: 'info',
            detail: 'Desmanchado a mano, limpieza según etiqueta y planchado artesanal.',
          },
          {
            service: 'Edredones nórdicos y mantas de invierno',
            primaryValue: 'Planta Central Mimos (Vigo)',
            badgeText: 'Recepción en tienda',
            badgeTone: 'info',
            detail: 'Lavado de gran capacidad y secado lento para esponjar plumón natural.',
          },
          {
            service: 'Limpieza de alfombras',
            primaryValue: 'Taller especialista colaborador',
            secondaryText: 'Medición en mostrador',
            detail: 'Descarga fácil en Escultor Nogueira; desempolvado y lavado plano.',
          },
          {
            service: 'Cremalleras, bordados y arreglos de sastre',
            primaryValue: 'Taller in situ (G. Espino 42)',
            badgeText: 'Confección propia',
            badgeTone: 'success',
            detail: 'Prueba de ajuste en tienda si es necesario antes de rematar.',
          },
          {
            service: 'Prendas de piel, cuero, ante y peletería',
            primaryValue: 'Tratamiento especializado',
            secondaryText: 'Valoración previa',
            detail: 'Revisión técnica de elasticidad y tintura con plazo propio tras valorar.',
          },
        ],
      }}
      directionsSection={{
        eyebrow: 'Accesibilidad y Transporte',
        title: 'Cómo Llegar a Mimos Gregorio Espino en Vigo',
        intro:
          'Ubicación céntrica entre Martínez Garrido y la peatonal del Calvario con accesos sencillos tanto a pie como en coche o transporte público.',
        cards: [
          {
            icon: 'car',
            title: 'En Coche Particular',
            paragraph1: (
              <>
                Dispones de una <strong>zona de carga y descarga</strong> autorizada en Rúa do
                Escultor Nogueira, justo al doblar la esquina de la tienda.
              </>
            ),
            paragraph2:
              'Ideal si traes edredones o alfombras: paras a 15 metros de la entrada y nuestro equipo te ayuda a descargar.',
          },
          {
            icon: 'bus',
            title: 'En Autobús Urbano (Vitrasa)',
            paragraph1:
              'Líneas urbanas verificadas con paso directo por Alcalde Gregorio Espino:',
            badges: ['4C', 'H2', '23', 'N4 (nocturna)'],
            paragraph2:
              'Parada a menos de 2 minutos caminando del número 42. Consulta horarios en',
            link: {
              label: 'vitrasa.es',
              href: 'https://www.vitrasa.es',
            },
          },
          {
            icon: 'map-pin',
            title: 'A Pie desde O Calvario',
            paragraph1: (
              <>
                A escasos <strong>300 metros de la peatonal del Calvario</strong> y del Mercado
                Municipal de O Calvario.
              </>
            ),
            paragraph2:
              'Acera amplia y llana con paseo arbolado frente al escaparate, con acceso fácil para carritos de bebé o personas de movilidad reducida.',
          },
        ],
        gpsTitle: '¿Quieres que tu navegador te guíe hasta la puerta?',
        gpsSubtitle: 'Coordenadas GPS: 42.22836, -8.707589 · Alcalde Gregorio Espino, 42, Vigo',
      }}
      faqSection={{
        title: 'Preguntas Frecuentes sobre la Tienda de Gregorio Espino',
        subtitle: 'Todo lo que necesitas saber antes de venir o entregar tus prendas.',
        items: [
          {
            question: '¿Tengo que pedir cita previa para llevar prendas a arreglar o limpiar?',
            answer:
              'No, no hace falta cita previa en ningún momento. Puedes acudir libremente en nuestro horario de apertura (lunes a viernes de 09:30 a 13:30 y de 16:30 a 20:00, y sábados de 09:30 a 13:00). Te atenderemos directamente en el mostrador.',
          },
          {
            question: '¿Se pueden probar las prendas en la tienda para tomar la medida del bajo?',
            answer:
              'Sí, por supuesto. Disponemos de espacio para que puedas probarte pantalones, faldas, vestidos o chaquetas, y nuestra modista tomará la medida exacta con alfileres según tus indicaciones y el calzado que vayas a utilizar.',
          },
          {
            question: '¿Puedo entregar alfombras grandes viniendo en coche?',
            answer:
              'Sí, es una de las mayores comodidades de esta tienda. Justo en la bocacalle lateral de Rúa do Escultor Nogueira dispones de zona de carga y descarga a pocos metros de la puerta. Si nos avisas al llegar, nuestro personal te ayuda a bajarlas del vehículo.',
          },
          {
            question: '¿Disponéis de servicio de arreglos express o urgentes?',
            answer:
              'Para arreglos sencillos como bajos de pantalón o cremalleras comunes podemos valorar un plazo exprés, pero siempre hay que preguntar primero en tienda/taller si es posible hacerlo según la carga de trabajo de ese momento.',
          },
          {
            question: '¿Cómo me notificáis cuando las prendas están listas para recoger?',
            answer:
              'Te enviamos un aviso por WhatsApp en cuanto tu pedido ha pasado nuestro control de calidad. Así evitas viajes innecesarios.',
          },
          {
            question: '¿Qué métodos de pago aceptáis en la tienda de Gregorio Espino?',
            answer:
              'Aceptamos tarjeta bancaria y dinero en efectivo (consulta en mostrador otros medios disponibles). Entregamos siempre resguardo oficial con IVA desglosado.',
          },
          {
            question: 'Si después no puedo desplazarme a recogerlas, ¿podéis llevármelas a casa?',
            answer:
              'Sí. Si por cualquier motivo prefieres que te entreguemos tus prendas limpias en tu domicilio o lugar de trabajo en Vigo, solo tienes que indicárnoslo por WhatsApp y coordinamos la entrega con nuestra furgoneta propia de reparto.',
          },
        ],
      }}
      closingSection={{
        eyebrow: 'Más de 15 años cuidando los textiles de Vigo',
        title: 'Cuidado profesional con el trato cercano de toda la vida',
        description: (
          <>
            En nuestra tienda de Alcalde Gregorio Espino 42 no eres un número de orden. Nuestro
            equipo y nuestra mascota, el <strong>Oso Mimos</strong>, te reciben en mostrador para
            asesorarte sobre cómo quitar esa mancha difícil, coger el bajo justo a tu medida o
            renovar tus edredones y alfombras para el invierno.
          </>
        ),
        whatsappLabel: 'Consultar ahora con Mimo',
        ositoSrc: '/images/ositos/osito-costura.webp',
      }}
    />
  );
};
