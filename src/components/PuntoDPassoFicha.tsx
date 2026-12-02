import React from 'react';
import {
  REGISTROS_PUNTOS,
  PuntoRegistro,
  buildGoogleMapsUrl,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import { getStoreStatusById } from '../utils/storeStatus';
import { EstablishmentSheet } from './EstablishmentSheet';

interface PuntoDPassoFichaProps {
  onNavigate?: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  isModal?: boolean;
  onClose?: () => void;
}

export const PuntoDPassoFicha: React.FC<PuntoDPassoFichaProps> = ({
  onNavigate,
  isModal = false,
  onClose,
}) => {
  const punto: PuntoRegistro =
    REGISTROS_PUNTOS.find((p: PuntoRegistro) => p.id === 'punto-vigo-dpasso') ??
    REGISTROS_PUNTOS[REGISTROS_PUNTOS.length - 1];

  const storeStatus = getStoreStatusById('punto-vigo-dpasso');
  const whatsappUrl = buildMimoWhatsAppUrl(
    `Hola, Mimo. Quiero hacer una consulta sobre el punto colaborador D'Passo en Vigo (${punto.direccion}).`
  );
  const mapsUrl = buildGoogleMapsUrl(punto);

  return (
    <EstablishmentSheet
      onNavigate={onNavigate}
      isModal={isModal}
      onClose={onClose}
      storeId={punto.id}
      modalLabel="Ficha del Establecimiento Colaborador"
      establishmentKindLabel="Punto Colaborador Oficial Mimos · Vigo"
      heroEyebrow="Punto Colaborador Oficial · Vigo"
      isOpen={storeStatus.isOpen}
      statusText={storeStatus.statusText}
      pageTitle={`Tintorería y lavandería Mimos en ${punto.nombre_mostrado} (Vigo · As Travesas)`}
      modalTitle={`${punto.nombre_mostrado} (Vigo)`}
      subtitle="Punto colaborador independiente de recepción y recogida de Tintorería Mimos en Vigo"
      lightboxSubtitle={`Punto Colaborador Oficial Mimos · ${punto.localidad}`}
      fallbackIcon="handshake"
      photos={[
        {
          id: 'fachada',
          buttonLabel: '1. Fachada & Rótulo',
          url: '/images/dpasso-vigo/fachada-dpasso-vigo.webp',
          width: 1200,
          height: 670,
          titulo: "Fachada Principal y Rótulo de D'Passo (Vigo)",
          subtitulo: `Acceso exterior del punto colaborador en ${punto.direccion} (${punto.localidad}).`,
          tag: 'Fachada Principal',
          detalle: `Entrada a cota cero en ${punto.direccion} (zona As Travesas / Balaídos, Vigo), fácilmente reconocible por el rótulo lateral D'PASSO y el escaparate con vinilo oficial de Tintorería Mimos.`,
        },
        {
          id: 'interior',
          buttonLabel: '2. Interior & Vitrina',
          url: '/images/dpasso-vigo/interior-punto-recogida-dpasso-vigo.webp',
          width: 1200,
          height: 670,
          titulo: 'Interior: Vitrina y Punto de Recogida Mimos',
          subtitulo: 'Vitrina dedicada de tintorería y lavandería dentro del establecimiento.',
          tag: 'Interior & Vitrina',
          detalle:
            'Zona interior protegida y acondicionada para recibir, custodiar en funda y entregar trajes, abrigos, prendas delicadas, coladas y textiles del hogar con resguardo oficial.',
        },
        {
          id: 'escaparate',
          buttonLabel: '3. Escaparate & Acceso',
          url: '/images/dpasso-vigo/escaparate-dpasso-vigo.webp',
          width: 1024,
          height: 765,
          fit: 'contain',
          titulo: 'Escaparate Exterior y Relación de Servicios',
          subtitulo: `Escaparate y señalización de servicios Mimos en ${punto.direccion}.`,
          tag: 'Escaparate y Servicios',
          detalle:
            'Listado visible desde el exterior con recepción de tintorería, lavandería, alfombras, ropa de hogar, coladas y tapicerías, además de coordinación con el servicio a domicilio de Mimos.',
        },
      ]}
      addressNode={
        <>
          <strong>{punto.direccion}</strong>, {punto.codigo_postal} {punto.localidad} (Pontevedra).
        </>
      }
      quickInfoBox={[
        {
          icon: 'car',
          content: (
            <>
              <strong>Aparcamiento & Acceso:</strong> {punto.aparcamiento} Entrada directa a pie de
              calle para dejar o recoger prendas pesadas.
            </>
          ),
        },
        {
          icon: 'store',
          content: (
            <>
              <strong>Entorno:</strong> En {punto.direccion} (entorno As Travesas / Balaídos),
              práctico para entregar encargos cerca de casa sin cruzar toda la ciudad.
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
      shareUrlPath="/punto-mimos-dpasso-vigo"
      shareButtonTitle="Copiar enlace directo de este punto"
      highlightsSectionAriaLabel="Ventajas y características de D'Passo Vigo como punto colaborador Mimos"
      highlights={[
        {
          icon: 'map-pin',
          title: 'Camiño Espedrigada, 9',
          description: `Acceso directo a cota cero en Vigo (${punto.codigo_postal}) sin desplazamientos hasta Navia.`,
        },
        {
          icon: 'handshake',
          title: 'Punto Oficial Mimos',
          description:
            'Recepción oficial de tintorería, edredones, coladas y tapicerías (para central) y alfombras (con taller especialista).',
        },
        {
          icon: 'sparkles',
          title: 'Vitrina y Aviso Directo',
          description:
            'Prendas custodiadas en funda dentro de vitrina cerrada y aviso cuando regresan listas.',
        },
        {
          icon: 'shield',
          title: 'Tarifas Oficiales de Vigo',
          description:
            'Los mismos precios que en nuestras tiendas propias, con resguardo numerado sin sobrecostes.',
        },
      ]}
      scheduleTitle="Horario de Atención al Público"
      scheduleSubtitle="Recepción y entrega en mostrador"
      scheduleRows={[
        {
          day: 'Lunes a Viernes',
          note: 'Jornada completa partida',
          hours: ['09:30 – 13:30', '16:30 – 20:30'],
        },
        {
          day: 'Sábados',
          note: 'Fin de semana',
          hours: ['Cerrado'],
          muted: true,
        },
        {
          day: 'Domingos y Festivos',
          note: 'Descanso comercial',
          hours: ['Cerrado'],
          muted: true,
        },
      ]}
      scheduleFooterNotes={[
        {
          type: 'truck',
          content: (
            <>
              <strong>Logística propia:</strong> Traslado en furgoneta de Tintorería Mimos a Navia.
            </>
          ),
        },
        {
          type: 'receipt',
          content: (
            <>
              <strong>Resguardo oficial:</strong> Entrega con ticket numerado y garantía Mimos.
            </>
          ),
        },
      ]}
      atelierPanel={{
        icon: 'shirt',
        title: 'Recepción Oficial de Tintorería & Lavandería',
        subtitle: 'Mismos acabados y precios oficiales que en nuestras tiendas propias de Vigo',
        badgeLabel: 'Central Mimos Navia',
        description: (
          <>
            En <strong>D&apos;Passo ({punto.direccion})</strong> puedes dejar tus prendas y textiles
            del hogar para cualquier tratamiento de tintorería, lavandería o limpieza técnica sin
            desplazarte hasta nuestra planta de Navia:
          </>
        ),
        items: [
          {
            title: 'Trajes, americanas y abrigos',
            description:
              'Limpieza en seco o húmedo, desmanchado manual y planchado profesional.',
          },
          {
            title: 'Edredones nórdicos y mantas',
            description: 'Lavado de gran capacidad, higienización térmica y secado controlado.',
          },
          {
            title: 'Alfombras y tapicerías',
            description:
              'Recepción de alfombras y piezas textiles para gestión con taller especialista.',
          },
          {
            title: 'Colada familiar y ropa de hogar',
            description: 'Lavado semanal de sábanas, toallas, cortinas y prendas de uso diario.',
          },
          {
            title: 'Camisas y planchado profesional',
            description: 'Acabado con prensa y vapor para entrega en percha con funda o doblada.',
          },
          {
            title: 'Coordinación a domicilio',
            description:
              'Posibilidad de concertar entrega directa en domicilio con Mimo por WhatsApp.',
          },
        ],
        footer: {
          kind: 'warning-with-link',
          text: 'Sin arreglos de costura en este local: para composturas acude a nuestras tiendas propias.',
          linkHref: '/arreglos-de-ropa-vigo',
          linkLabel: 'Ver tiendas con Arreglos de Ropa',
          closeModalOnNavigate: true,
        },
      }}
      servicesSection={{
        kicker: 'Catálogo de Recepción',
        verifiedLabel: `100% Confirmado en ${punto.localidad}`,
        title: "Todos los Servicios de Tintorería y Lavandería en D'Passo",
        intro:
          'Recepción directa en mostrador para vecinos, familias y negocios de Vigo. Tus prendas viajan protegidas hasta nuestra planta central en Navia y regresan listas para recoger.',
        cards: [
          {
            icon: 'shirt',
            title: 'Tintorería y Limpieza en Seco',
            description:
              'Cuidado especializado para trajes de chaqueta, americanas, abrigos de paño, prendas de lana, gabardinas y vestidos de fiesta, ceremonia o comunión.',
            bullets: [
              'Desmanchado artesanal previo en central',
              'Planchado con prensa de vapor y funda',
            ],
          },
          {
            icon: 'layers',
            title: 'Edredones Nórdicos y Mantas',
            description:
              'Lavado e higienización térmica de edredones de plumón natural, fibra sintética, colchas y mantas de cama grande, con secado que mantiene el volumen mullido.',
            bullets: [
              'Higienización profunda sin apelmazar',
              'Secado completo y embolsado limpio listo para guardar',
            ],
          },
          {
            icon: 'sparkles',
            title: 'Punto Receptor de Alfombras',
            description:
              'Recepción cómoda en Camiño Espedrigada para alfombras de lana, sintéticas, pelo largo o kilims. Se miden y gestionan con taller especialista colaborador.',
            bullets: [
              'Desempolvado mecánico y lavado plano',
              'Sin tener que desplazarte hasta Navia',
            ],
          },
          {
            icon: 'clock',
            title: 'Colada Familiar & Planchado',
            description:
              'Ahorra tiempo cada semana con nuestro servicio de lavado para ropa de uso diario, toallas y sábanas, junto con planchado profesional de camisas y pantalones.',
            bullets: [
              'Camisas en percha o dobladas para viaje',
              'Ropa clasificada, lavada y doblada',
            ],
          },
          {
            icon: 'shield',
            title: 'Ropa de Hogar y Tapicerías',
            description:
              'Limpieza de cortinas, visillos, fundas de sofá desmontables, cojines y mantelerías con tratamiento específico según la etiqueta y composición del tejido.',
            bullets: [
              'Cuidado de tejidos delicados y lino',
              'Eliminación de olores y alérgenos',
            ],
          },
          {
            icon: 'truck',
            title: 'Coordinación de Entrega a Domicilio',
            description:
              "Si dejas tus prendas en D'Passo pero luego prefieres recibirlas directamente en casa o en el trabajo, puedes coordinar el reparto en Vigo por WhatsApp con Mimo.",
            bullets: [
              'Rutas propias en Vigo acordadas con Mimo',
              'Práctico para alfombras y edredones',
            ],
          },
        ],
      }}
      planningSection={{
        eyebrow: 'Operativa Transparente',
        title: "Qué Prendas Recogemos en D'Passo y Cómo Se Procesan",
        rightNote: 'Mismo proceso de calidad de Tintorería Mimos Navia',
        columns: {
          col1: 'Servicio / Tipo de Prenda',
          col2: 'Dónde se procesa',
          col3: "Recepción en D'Passo",
          col4: 'Detalle Operativo',
        },
        rows: [
          {
            service: 'Trajes de chaqueta, americanas, abrigos y vestidos',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Disponible',
            badgeTone: 'success',
            detail: 'Desmanchado manual, limpieza en seco o húmedo y entrega en percha con funda.',
          },
          {
            service: 'Camisas, pantalones y planchado semanal',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Disponible',
            badgeTone: 'success',
            detail: 'Acabado con prensa y vapor; opción en percha o doblada según preferencia.',
          },
          {
            service: 'Edredones nórdicos, mantas y ropa de cama',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Disponible',
            badgeTone: 'success',
            detail: 'Lavado de gran capacidad y secado lento para esponjar plumón o fibra.',
          },
          {
            service: 'Fundas de sofá, cortinas y tapicerías',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Disponible',
            badgeTone: 'success',
            detail: 'Lavado según fibra y tejido para conservar textura y ajuste.',
          },
          {
            service: 'Alfombras',
            primaryValue: 'Taller especialista colaborador',
            badgeText: 'Disponible',
            badgeTone: 'success',
            detail: 'Desempolvado mecánico, lavado plano e higienización según fibra y tamaño.',
          },
          {
            service: 'Colada familiar y ropa de diario',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Disponible',
            badgeTone: 'success',
            detail: 'Lavado higienizante, secado y doblado listo para guardar en armario.',
          },
          {
            service: 'Costura, bajos y arreglo de cremalleras',
            primaryValue: 'Tiendas propias Mimos (Vigo)',
            badgeText: 'Solo tiendas propias',
            badgeTone: 'neutral',
            detail:
              'Para composturas y arreglos dispones de Navia, Rúa Venezuela y Gregorio Espino.',
          },
        ],
      }}
      directionsSection={{
        eyebrow: 'Accesibilidad y Transporte',
        title: "Cómo Llegar a D'Passo en Vigo",
        intro: `En ${punto.direccion} (${punto.codigo_postal} ${punto.localidad}), con entrada directa desde la acera y cómodo acceso tanto a pie como en coche o autobús urbano.`,
        cards: [
          {
            icon: 'car',
            title: 'En Coche Particular',
            paragraph1: `${punto.aparcamiento} Cómodo si te acercas desde Av. de Fragoso, Av. de Castelao o Balaídos.`,
            paragraph2:
              'Práctico para descargar edredones, bolsas de colada o alfombras a pie de tienda.',
          },
          {
            icon: 'bus',
            title: 'En Autobús Urbano',
            paragraph1:
              'Paradas de autobús urbano de Vigo en el entorno de As Travesas, Av. de Fragoso y Balaídos.',
            paragraph2: 'A pocos minutos caminando hasta Camiño Espedrigada, 9 bajo.',
          },
          {
            icon: 'map-pin',
            title: 'A Pie por el Barrio',
            paragraph1: (
              <>
                Situado en <strong>{punto.direccion}</strong>, punto de paso habitual en el entorno
                de Balaídos y As Travesas.
              </>
            ),
            paragraph2: 'Entrada comercial a cota cero, cómoda con carritos o bolsas de ropa.',
          },
        ],
        gpsTitle: '¿Quieres que tu navegador te guíe hasta la puerta?',
        gpsSubtitle: `Coordenadas GPS: ${punto.latitud}, ${punto.longitud} · ${punto.direccion}, ${punto.localidad}`,
      }}
      faqSection={{
        title: "Preguntas Frecuentes sobre el Punto D'Passo en Vigo",
        subtitle:
          'Todo lo que necesitas saber antes de entregar o recoger tus prendas en Camiño Espedrigada, 9 bajo.',
        items: [
          {
            question: "¿Cómo funciona la entrega de ropa para Tintorería Mimos en D'Passo?",
            answer: `Llevas tus prendas (trajes, vestidos, abrigos, edredones, alfombras o colada familiar) a D'Passo en ${punto.direccion}, Vigo. Allí registran tu encargo con tu resguardo oficial. Nuestra furgoneta traslada tus prendas y textiles del hogar a nuestras instalaciones centrales de Mimos en Navia (y las alfombras al taller especialista colaborador) y las devuelve listas y protegidas al punto para que pases a recogerlas.`,
          },
          {
            question: "¿Cuál es el horario de apertura de D'Passo en Vigo?",
            answer:
              'El establecimiento atiende de lunes a viernes en horario partido de 09:30 a 13:30 y de 16:30 a 20:30. Los sábados, domingos y festivos permanece cerrado.',
          },
          {
            question: "¿Se realizan arreglos de costura o composturas en D'Passo?",
            answer:
              "No. D'Passo actúa como punto colaborador oficial de recogida y entrega para tintorería, lavandería, planchado, colada familiar, ropa de hogar y alfombras, pero no cuenta con taller de costura en el local. Si necesitas bajos, cremalleras o arreglos de ropa, contamos con talleres propios de costura in situ en Vigo (Rúa de Venezuela, 29 y Gregorio Espino, 42) además de recepción y entrega de arreglos en nuestra tienda de Navia.",
          },
          {
            question: '¿Se pueden entregar edredones nórdicos y alfombras grandes en este punto?',
            answer:
              'Sí. En D’Passo recibimos edredones sintéticos y de plumón natural, mantas, colchas, cortinas y alfombras. En nuestra central de Navia tratamos los edredones, cortinas y mantas, y gestionamos la limpieza de las alfombras mediante taller especialista colaborador con secado controlado.',
          },
          {
            question: '¿Los precios son los mismos que en las tiendas propias de Tintorería Mimos?',
            answer:
              'Sí. Se aplican exactamente las mismas tarifas oficiales de Tintorería Mimos que en nuestras 3 tiendas propias de Vigo, sin recargos por recepción ni transporte desde el punto colaborador.',
          },
          {
            question: '¿Puedo consultar por WhatsApp antes de llevar la prenda o pedir entrega en casa?',
            answer:
              'Por supuesto. Puedes escribir directamente a Mimo por WhatsApp al 655 536 844 o llamar a D’Passo al 986 23 06 43. Si después prefieres que te entreguemos los encargos limpios en tu domicilio o trabajo en Vigo, también puedes coordinarlo con Mimo por WhatsApp.',
          },
        ],
      }}
      closingSection={{
        eyebrow: 'La tecnología de Mimos con la comodidad de entregar cerca de ti en Vigo',
        title: "Cuidado textil profesional en el punto D'Passo",
        description: `En ${punto.nombre_mostrado} (${punto.direccion}, ${punto.localidad}) tienes un punto cercano de recepción y entrega para tus encargos de tintorería, lavandería, edredones y alfombras con el respaldo de nuestra central en Navia.`,
        whatsappLabel: 'Consultar ahora con Mimo',
        ositoSrc: '/images/ositos/osito-furgoneta.webp',
      }}
    />
  );
};
