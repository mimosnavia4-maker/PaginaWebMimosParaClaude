import React from 'react';
import {
  REGISTROS_PUNTOS,
  PuntoRegistro,
  buildGoogleMapsUrl,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import { getStoreStatusById } from '../utils/storeStatus';
import { EstablishmentSheet } from './EstablishmentSheet';

interface TiendaNaviaFichaProps {
  onNavigate?: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  isModal?: boolean;
  onClose?: () => void;
}

export const TiendaNaviaFicha: React.FC<TiendaNaviaFichaProps> = ({
  onNavigate,
  isModal = false,
  onClose,
}) => {
  const punto: PuntoRegistro =
    REGISTROS_PUNTOS.find((p: PuntoRegistro) => p.id === 'as-teixugueiras') ||
    REGISTROS_PUNTOS[0];

  const storeStatus = getStoreStatusById('as-teixugueiras');
  const whatsappUrl = buildMimoWhatsAppUrl(
    'Hola, Mimo. Quiero hacer una consulta sobre la sede central de Navia (C/ Teixugueiras, 11, bajo 9, Vigo).'
  );
  const mapsUrl = buildGoogleMapsUrl(punto);

  return (
    <EstablishmentSheet
      onNavigate={onNavigate}
      isModal={isModal}
      onClose={onClose}
      storeId={punto.id}
      modalLabel="Ficha de Sede Central Mimos · Navia"
      establishmentKindLabel="Sede Central Mimos · Navia"
      heroEyebrow="Sede Central & Domicilio Social"
      isOpen={storeStatus.isOpen}
      statusText={storeStatus.statusText}
      pageTitle="Tintorería Mimos Navia – Sede Central en Vigo"
      modalTitle="Tintorería Mimos Navia"
      subtitle="Tintorería, Lavandería, Planchado y Centro de Operaciones en Vigo"
      lightboxSubtitle="Sede Central Mimos · Navia, Vigo"
      fallbackIcon="building"
      photos={[
        {
          id: 'fachada',
          buttonLabel: '1. Exterior Fachada',
          url: '/images/navia/fachada-mimos-navia-vigo.webp',
          width: 930,
          height: 580,
          titulo: 'Fachada Principal y Acceso en Teixugueiras',
          subtitulo:
            'Rótulo azul distintivo Tintorería Lavandería Mimos Navia sobre fachada cerámica roja en Rúa das Teixugueiras 11, bajo 9.',
          tag: 'Exterior · Fachada & Rótulo',
          detalle:
            'Entrada a cota cero en bulevar peatonal accesible, sin barreras arquitectónicas y con amplia visibilidad comercial.',
        },
        {
          id: 'mostrador',
          buttonLabel: '2. Interior Mostrador',
          url: '/images/navia/mostrador-recepcion-mimos-navia-vigo.webp',
          width: 1200,
          height: 670,
          titulo: 'Interior: Mostrador de Atención y Recepción Personalizada',
          subtitulo:
            'Zona de atención donde revisamos cada prenda, tomamos notas de desmanchado y gestionamos la entrega en percha protegida.',
          tag: 'Interior · Mostrador de Atención',
          detalle:
            'Mostrador técnico con personal uniformado de Tintorería Mimos, clasificación cuidada por tipo de tejido y control riguroso de cada encargo.',
        },
        {
          id: 'planta',
          buttonLabel: '3. Interior Centro Planchado',
          url: '/images/navia/planta-planchado-mimos-navia-vigo.webp',
          width: 1200,
          height: 670,
          titulo: 'Interior: Centro Operativo de Planchado y Tratamiento',
          subtitulo:
            'Puestos profesionales de planchado por vapor, aspiración técnica y acabado artesanal para trajes, camisas y vestidos.',
          tag: 'Interior · Centro de Planchado',
          detalle:
            'Instalaciones industriales acondicionadas con prensas de vapor, iluminación cenital y operarias expertas de Tintorería Mimos.',
        },
      ]}
      addressNode={
        <>
          <strong>C/ Teixugueiras, 11, bajo 9</strong>, 36212 Vigo (Pontevedra).
        </>
      }
      quickInfoBox={[
        {
          icon: 'car',
          content: (
            <>
              <strong>Aparcamiento cómodo:</strong> Amplias plazas de estacionamiento en batería a
              lo largo del bulevar de Teixugueiras frente a los soportales para carga rápida de
              prendas y alfombras.
            </>
          ),
        },
        {
          icon: 'store',
          content: (
            <>
              <strong>Entorno:</strong> En el bulevar principal de Navia, con acceso a cota cero sin
              barreras arquitectónicas y rodeado de servicios de proximidad.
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
      shareUrlPath="/tienda-mimos-navia-vigo"
      shareButtonTitle="Copiar enlace directo de la tienda de Navia"
      highlightsSectionAriaLabel="Ventajas y características de Mimos Navia"
      highlights={[
        {
          icon: 'building',
          title: 'Sede Central Mimos',
          description:
            'Planta operativa de planchado, desmanchado y coordinación logística de Vigo.',
        },
        {
          icon: 'car',
          title: 'Aparcamiento en Bulevar',
          description:
            'Fácil parada en batería a pocos metros de la entrada para dejar o cargar prendas.',
        },
        {
          icon: 'sparkles',
          title: 'Aviso por WhatsApp',
          description:
            'Te notificamos por WhatsApp en cuanto tu encargo esté terminado y revisado para recoger.',
        },
        {
          icon: 'shield',
          title: 'Garantía y Confianza',
          description:
            'Ticket oficial de depósito numerado y el cuidado minucioso de nuestro equipo.',
        },
      ]}
      scheduleTitle="Horario de Atención en Navia"
      scheduleSubtitle="Atención directa en mostrador"
      scheduleRows={[
        {
          day: 'Lunes a Viernes',
          note: 'Jornada completa partida',
          hours: ['09:30 – 14:00', '16:00 – 20:00'],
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
              <strong>Cobro disponible:</strong> Tarjeta y Efectivo (consulta en mostrador otros
              medios disponibles).
            </>
          ),
        },
        {
          type: 'receipt',
          content: (
            <>
              <strong>Resguardo oficial:</strong> Entrega con ticket de depósito con desglose e
              IVA.
            </>
          ),
        },
      ]}
      atelierPanel={{
        icon: 'scissors',
        title: 'Recepción de Costura y Arreglos de Ropa',
        subtitle: 'Depósito en Navia coordinado con nuestros talleres propios in situ',
        badgeLabel: 'Confección Propia',
        description: (
          <>
            En la <strong>tienda de Navia</strong> recibimos tus prendas para arreglos, tomamos
            nota precisa de tus indicaciones y las derivamos a nuestros talleres propios de costura
            in situ (en Gregorio Espino y Venezuela) para su confección profesional. Te las
            entregamos de vuelta en Navia limpias, ajustadas y perfectamente planchadas.
          </>
        ),
        items: [
          {
            title: 'Bajos de pantalón',
            description:
              'Vaquero con remate original, traje con puntada invisible o bajo deportivo.',
          },
          {
            title: 'Cambio de cremalleras',
            description:
              'Sustitución de cremalleras en anoraks, chaquetones, vestidos y faldas.',
          },
          {
            title: 'Ajuste de cinturas y tallas',
            description: 'Estrechar y ensanchar pantalones, faldas, americanas y camisas.',
          },
          {
            title: 'Zurcidos y reparaciones',
            description: 'Reparación de descosidos, roturas en costuras y refuerzo de forros.',
          },
          {
            title: 'Prendas de fiesta y ceremonia',
            description: 'Ajustes en vestidos delicados, tirantes y dobladillos finos.',
          },
          {
            title: 'Planchado final artesanal',
            description: 'Cada prenda arreglada se entrega planchada a vapor en percha.',
          },
        ],
        footer: {
          kind: 'link',
          text: '¿Prefieres taller de costura con probador in situ? Acude a Gregorio Espino o Rúa de Venezuela.',
          linkHref: '/arreglos-de-ropa-vigo',
          linkLabel: 'Ver tiendas con taller in situ (G. Espino y Venezuela)',
        },
      }}
      servicesSection={{
        kicker: 'Catálogo de Sede Central',
        verifiedLabel: '100% Confirmado en Navia',
        title: 'Todos los Servicios de Tintorería y Lavandería en Navia',
        intro:
          'Recepción directa en mostrador para particulares, familias, profesionales y empresas del área de Navia, Samil, Alcabre, Coia y todo Vigo.',
        cards: [
          {
            icon: 'shirt',
            title: 'Tintorería y Limpieza en Seco',
            description:
              'Tratamiento técnico especializado para trajes, americanas, abrigos de paño, prendas de lana noble, gabardinas y vestidos de ceremonia o comunión.',
            bullets: [
              'Desmanchado manual prenda a prenda',
              'Planchado por vapor y entrega en percha protegida',
            ],
          },
          {
            icon: 'layers',
            title: 'Edredones Nórdicos y Mantas',
            description:
              'Higienización térmica de edredones de plumón, plumas y fibras sintéticas. Secado controlado para devolver el volumen mullido sin apelmazar el relleno interior.',
            bullets: [
              'Tratamiento higiénico antiácaros y bactericida',
              'Secado completo antihumedad y embolsado limpio',
            ],
          },
          {
            icon: 'car',
            title: 'Recepción de Alfombras',
            description:
              'Recepción directa de alfombras de lana, seda, pelo largo y kilims. Medición exacta en mostrador y gestión con taller especialista colaborador.',
            bullets: [
              'Aspirado mecánico profundo y desinfección',
              'Aparcamiento en Teixugueiras para descargar fácilmente',
            ],
          },
          {
            icon: 'clock',
            title: 'Colada Familiar y Camisas',
            description:
              'Ahorra horas cada semana delegando la colada diaria (lavar y doblar, lavar y planchar o combinada por prenda), toallas y sábanas. Planchado artesanal de camisas con cuellos y puños impecables.',
            bullets: [
              'Camisas en percha con funda o dobladas para viaje',
              'Valoración transparente según volumen y modalidad',
            ],
          },
          {
            icon: 'shield',
            title: 'Piel, Cuero y Ante',
            description:
              'Limpieza, nutrición y reengrase de cazadoras de piel, chaquetones de ante, serraje y piezas de peletería. Recuperación de flexibilidad y color natural.',
            bullets: [
              'Tratamientos artesanos respetuosos con el cuero',
              'Tratamiento hidrófugo antimanchas disponible',
            ],
          },
          {
            icon: 'truck',
            title: 'Base de Recogida y Entrega a Domicilio',
            description:
              'Desde Navia coordinamos nuestras rutas de reparto a domicilio para Vigo y comarca (sujeto a importe mínimo de servicio a consultar). Puedes pedir recogida o entrega en tu casa por WhatsApp o en la web.',
            bullets: [
              'Franjas acordadas previamente por WhatsApp',
              'Ideal para alfombras grandes o lotes familiares',
            ],
          },
        ],
      }}
      planningSection={{
        eyebrow: 'Operativa Transparente',
        title: 'Qué Tratamos en Navia y Cómo Se Gestiona Cada Prenda',
        rightNote: 'Plazo exacto confirmado en mostrador o por WhatsApp según prenda',
        columns: {
          col1: 'Servicio / Tipo de Prenda',
          col2: 'Dónde se procesa',
          col3: 'Recepción en Navia',
          col4: 'Detalle Operativo',
        },
        rows: [
          {
            service: 'Coladas familiares y camisas semanales',
            primaryValue: 'Planta Central Navia',
            badgeText: 'Directo en sede',
            badgeTone: 'success',
            detail: 'Lavado, secado completo antihumedad y doblado o planchado artesanal.',
          },
          {
            service: 'Trajes de sastre, americanas y vestidos',
            primaryValue: 'Planta Central Navia',
            badgeText: 'Directo en sede',
            badgeTone: 'info',
            detail: 'Desmanchado manual previo, limpieza según etiqueta y prensa de vapor.',
          },
          {
            service: 'Edredones nórdicos y mantas de cama',
            primaryValue: 'Planta Central Navia',
            badgeText: 'Directo en sede',
            badgeTone: 'info',
            detail: 'Secado progresivo de gran capacidad para esponjar plumón y fibras.',
          },
          {
            service: 'Limpieza de alfombras',
            primaryValue: 'Taller especialista colaborador',
            secondaryText: 'Recepción sin mínimo',
            detail:
              'Medición en Navia; desempolvado, lavado en plano y secado mediante taller especialista.',
          },
          {
            service: 'Arreglos y composturas de ropa',
            primaryValue: 'Talleres propios (G. Espino / Venezuela)',
            secondaryText: 'Recepción y entrega en Navia',
            detail:
              'Toma de notas en mostrador de Navia, confección en nuestros talleres propios y entrega de vuelta.',
          },
          {
            service: 'Prendas de piel, ante, cuero y peletería',
            primaryValue: 'Tratamiento especializado',
            secondaryText: 'Valoración previa',
            detail:
              'Revisión individual de elasticidad y acabado con plazo propio confirmado tras valorar la pieza.',
          },
        ],
      }}
      directionsSection={{
        eyebrow: 'Accesibilidad y Transporte',
        title: 'Cómo Llegar a Tintorería Mimos Navia en Vigo',
        intro:
          'Ubicación privilegiada en el bulevar de Teixugueiras, con accesos directos desde la circunvalación VG-20 y excelente comunicación con Samil y Coia.',
        cards: [
          {
            icon: 'car',
            title: 'En Coche Particular',
            paragraph1: (
              <>
                Acceso muy rápido desde la <strong>VG-20</strong> (salida Navia/Samil) o desde la
                Avenida de Castelao y Avenida de Europa.
              </>
            ),
            paragraph2:
              'Dispones de aparcamiento público en batería frente a los soportales para parar a dejar o recoger bultos pesados.',
          },
          {
            icon: 'bus',
            title: 'En Autobús Urbano (Vitrasa)',
            paragraph1:
              'Líneas urbanas verificadas con paso por Rúa das Teixugueiras (Navia):',
            badges: ['L13', 'L15A', 'N2 (nocturna)', 'N4 (nocturna)'],
            paragraph2:
              'Parada en Rúa das Teixugueiras a pocos metros del bajo 9. Consulta paradas y horarios actualizados en',
            link: {
              label: 'vitrasa.es',
              href: 'https://www.vitrasa.es',
            },
          },
          {
            icon: 'map-pin',
            title: 'A Pie en el Barrio de Navia',
            paragraph1: (
              <>
                Ubicada en los <strong>soportales comerciales de Teixugueiras 11</strong>, junto a
                comercios de barrio y zonas peatonales.
              </>
            ),
            paragraph2:
              'Entrada sin escalones, llana y 100% adaptada para carritos de bebé y personas de movilidad reducida.',
          },
        ],
        gpsTitle: '¿Quieres abrir la ruta directa en tu GPS?',
        gpsSubtitle: 'Coordenadas GPS: 42.21223, -8.754691 · C/ Teixugueiras, 11, bajo 9, Navia (Vigo)',
      }}
      faqSection={{
        title: 'Preguntas Frecuentes sobre la Tienda de Navia',
        subtitle: 'Todo lo que necesitas saber para entregar tus prendas en nuestra sede central.',
        items: [
          {
            question: '¿Tengo que pedir cita previa para acudir a la tienda de Navia?',
            answer:
              'No, no necesitas cita previa. Puedes venir libremente dentro de nuestro horario habitual (lunes a viernes de 09:30 a 14:00 y de 16:00 a 20:00, y sábados de 10:00 a 13:30). Te atendemos directamente en el mostrador.',
          },
          {
            question: '¿Cómo funciona el servicio de arreglos y costura en la tienda de Navia?',
            answer:
              'En Navia recepcionamos tus prendas de vestir (bajos de pantalón, cremalleras, composturas, estrechar, etc.) y tomamos nota de todas las especificaciones. Las prendas se trasladan a nuestros talleres propios de costura in situ (en Gregorio Espino y Venezuela) y te las entregamos de vuelta en Navia perfectamente planchadas y terminadas.',
          },
          {
            question: '¿Se puede aparcar fácilmente cerca de la tienda en Teixugueiras?',
            answer:
              'Sí, Rúa das Teixugueiras dispone de un amplio bulevar con numerosas plazas de aparcamiento público en batería y en línea justo frente a la manzana de soportales. Puedes detenerte cómodamente para bajar o subir alfombras, mantas o lotes voluminosos de ropa.',
          },
          {
            question: '¿Puedo entregar alfombras grandes de lana o seda en la tienda de Navia?',
            answer:
              'Por supuesto. La sede de Navia es punto de recepción de alfombras. Medimos tu alfombra en el mostrador, revisamos el estado de las fibras y coordinamos su limpieza especializada, desinfección y secado en ambiente controlado mediante taller especialista colaborador.',
          },
          {
            question: '¿Cómo me avisáis cuando la ropa está lista para recoger?',
            answer:
              'Te avisamos por WhatsApp cuando tus prendas salen de planchado y pasan nuestro control de calidad. Así evitas desplazamientos innecesarios antes de tiempo.',
          },
          {
            question: '¿Qué formas de pago tenéis disponibles en el mostrador de Navia?',
            answer:
              'Aceptamos tarjeta bancaria y dinero en efectivo (puedes consultar en mostrador otros medios disponibles). Entregamos siempre justificante y ticket oficial con IVA desglosado.',
          },
          {
            question: '¿Puedo pedir que me entreguen en mi casa las prendas que dejé en Navia?',
            answer:
              'Sí. Navia coordina además nuestra flota propia de reparto a domicilio en Vigo y comarca. Si después prefieres recibir tus prendas, colada o alfombras directamente en tu casa u oficina, puedes solicitárnoslo por WhatsApp y acordamos la franja de entrega.',
          },
        ],
      }}
      closingSection={{
        eyebrow: 'Sede Central de Tintorería Mimos en Vigo',
        title: 'Cuidado textil profesional en el corazón de Navia',
        description:
          'En nuestra sede central de C/ Teixugueiras 11, bajo 9, te recibimos con la cercanía de siempre y la solvencia de nuestras instalaciones profesionales para tu ropa y textiles del hogar. Acércate para consultar cualquier duda sobre tus prendas, gestionar tus alfombras con especialista o dejar tu colada semanal.',
        whatsappLabel: 'Consultar ahora con Navia',
        ositoSrc: '/images/ositos/osito-tintoreria.webp',
      }}
    />
  );
};
