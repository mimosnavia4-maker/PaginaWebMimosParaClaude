import {
  ARTICULOS_BLOG_RESUMEN,
  CONTACT_INFO,
  CANALES_CONTACTO_CENTRAL,
  FAQ_PORTADA_SIN_PRECIOS,
  REGISTROS_PUNTOS,
  SERVICIOS_MIMOS,
  STORE_GOOGLE_RATINGS,
  TIENDAS_PROPIAS,
} from '../data/mimosData.ts';
import {
  APARTAMENTOS_TURISTICOS_DATA,
  BLOG_FAQS_MAP,
  LIMPIEZA_CASAS_DATA,
  LIMPIEZA_PROFESIONAL_DATA,
  SERVICIO_ALFOMBRAS_DATA,
  SERVICIO_ARREGLOS_DATA,
  SERVICIO_DETALLE_ENRIQUECIDO,
  SERVICIO_EMPRESAS_B2B_DATA,
  SERVICIO_NOVIA_CEREMONIA_DATA,
  SERVICIO_PIELES_DATA,
  SERVICIO_REPARACION_ALFOMBRAS_DATA,
  SERVICIO_SINIESTROS_FAQS,
  SERVICIO_SOFAS_FAQS,
  SERVICIO_TEXTILES_HOGAR_DATA,
} from '../data/servicePagesData.ts';
import { ZONAS_SEO_LOCAL } from '../data/zonasSeoData.ts';

import { ALL_ROUTE_PATHS, ROUTE_SEO_MAP } from '../data/routesSeoData.ts';
import type { RouteMeta } from '../data/routesSeoData.ts';
import { resolveCanonicalRoute } from '../data/redirectsData.ts';

export { resolveCanonicalRoute };

function buildStoreAggregateRating(
  storeId: 'as-teixugueiras' | 'gregorio-espino' | 'rua-venezuela'
): Record<string, unknown> | undefined {
  const rec = STORE_GOOGLE_RATINGS[storeId];
  if (!rec?.verificado || !rec.ratingValue || !rec.reviewCount || rec.reviewCount <= 0) {
    return undefined;
  }
  return {
    '@type': 'AggregateRating',
    ratingValue: Number(rec.ratingValue.toFixed(1)),
    reviewCount: rec.reviewCount,
    bestRating: 5,
    worstRating: 1,
  };
}

function buildConsolidatedOrganizationRating(): Record<string, unknown> | undefined {
  const records = Object.values(STORE_GOOGLE_RATINGS);
  if (
    records.length === 0 ||
    !records.every((r) => r.verificado && r.ratingValue && r.reviewCount && r.reviewCount > 0)
  ) {
    return undefined;
  }
  const totalReviews = records.reduce((acc, r) => acc + (r.reviewCount || 0), 0);
  const weightedSum = records.reduce(
    (acc, r) => acc + (r.ratingValue || 0) * (r.reviewCount || 0),
    0
  );
  return {
    '@type': 'AggregateRating',
    ratingValue: Number((weightedSum / totalReviews).toFixed(1)),
    reviewCount: totalReviews,
    bestRating: 5,
    worstRating: 1,
  };
}

export interface PageSEOConfig {
  title: string;
  description: string;
  canonical: string;
  robots: 'index, follow' | 'noindex, nofollow' | 'noindex, follow';
  ogType: 'website' | 'article';
  jsonLd: Record<string, unknown>;
}

export const KNOWN_ROUTES: string[] = ALL_ROUTE_PATHS;

export function isKnownRoute(rawPath: string): boolean {
  const resolved = resolveCanonicalRoute(rawPath);
  return KNOWN_ROUTES.includes(resolved);
}

function buildBreadcrumbSchema(
  items: { name: string; url: string }[]
): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export const ORGANIZATION_SCHEMA: Record<string, unknown> = {
  '@type': 'Organization',
  '@id': 'https://www.tintoreriamimos.es/#organization',
  name: 'Tintorería Mimos',
  legalName: 'Tintorería Mimos Navia, S.L.',
  taxID: 'ESB27755925',
  vatID: 'ESB27755925',
  url: 'https://www.tintoreriamimos.es/',
  logo: 'https://www.tintoreriamimos.es/logo-mimos.webp',
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT_INFO.streetAddress,
    addressLocality: 'Vigo',
    postalCode: '36212',
    addressRegion: 'Pontevedra',
    addressCountry: 'ES',
  },
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+34986125141',
    contactType: 'customer service',
    availableLanguage: ['es', 'gl'],
  },
  sameAs: [
    CONTACT_INFO.social.facebook,
    CONTACT_INFO.social.instagram,
    CONTACT_INFO.social.youtube,
    CONTACT_INFO.social.linkedin,
  ],
  subOrganization: [
    { '@id': 'https://www.tintoreriamimos.es/#tienda-navia' },
    { '@id': 'https://www.tintoreriamimos.es/#tienda-gregorio-espino' },
    { '@id': 'https://www.tintoreriamimos.es/#tienda-venezuela' },
  ],
  ...(buildConsolidatedOrganizationRating()
    ? { aggregateRating: buildConsolidatedOrganizationRating() }
    : {}),
};

export const TIENDA_NAVIA_SCHEMA: Record<string, unknown> = {
  '@type': 'DryCleaningOrLaundry',
  '@id': 'https://www.tintoreriamimos.es/#tienda-navia',
  name: 'Tintorería Mimos – Sede Central Navia',
  url: 'https://www.tintoreriamimos.es/tienda-mimos-navia-vigo',
  image: 'https://www.tintoreriamimos.es/images/navia/fachada-mimos-navia-vigo.jpg',
  telephone: '+34986125141',
  paymentAccepted: 'Cash, Credit Card',
  parentOrganization: { '@id': 'https://www.tintoreriamimos.es/#organization' },
  ...(buildStoreAggregateRating('as-teixugueiras')
    ? { aggregateRating: buildStoreAggregateRating('as-teixugueiras') }
    : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: CONTACT_INFO.streetAddress,
    addressLocality: 'Vigo',
    postalCode: '36212',
    addressRegion: 'Pontevedra',
    addressCountry: 'ES',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 42.21223,
    longitude: -8.754691,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:30',
      closes: '14:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '16:00',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '10:00',
      closes: '13:30',
    },
  ],
};

export const TIENDA_GREGORIO_ESPINO_SCHEMA: Record<string, unknown> = {
  '@type': 'DryCleaningOrLaundry',
  '@id': 'https://www.tintoreriamimos.es/#tienda-gregorio-espino',
  name: 'Tintorería Lavandería Mimos – Gregorio Espino',
  url: 'https://www.tintoreriamimos.es/tienda-mimos-gregorio-espino-vigo',
  image: 'https://www.tintoreriamimos.es/images/gregorio-espino/fachada-mimos-gregorio-espino-vigo.jpg',
  telephone: '+34986192787',
  paymentAccepted: 'Cash, Credit Card',
  parentOrganization: { '@id': 'https://www.tintoreriamimos.es/#organization' },
  ...(buildStoreAggregateRating('gregorio-espino')
    ? { aggregateRating: buildStoreAggregateRating('gregorio-espino') }
    : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Alcalde Gregorio Espino, 42, bajo',
    addressLocality: 'Vigo',
    postalCode: '36205',
    addressRegion: 'Pontevedra',
    addressCountry: 'ES',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 42.22836,
    longitude: -8.707589,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:30',
      closes: '13:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '16:30',
      closes: '20:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '09:30',
      closes: '13:00',
    },
  ],
};

export const TIENDA_VENEZUELA_SCHEMA: Record<string, unknown> = {
  '@type': 'DryCleaningOrLaundry',
  '@id': 'https://www.tintoreriamimos.es/#tienda-venezuela',
  name: 'Tintorería y Costura Mimos – Rúa de Venezuela 29 (Vigo Centro)',
  url: 'https://www.tintoreriamimos.es/tienda-mimos-venezuela-vigo',
  image: 'https://www.tintoreriamimos.es/images/mimos-venezuela/fachada-portal-mimos-venezuela-vigo.jpg',
  telephone: '+34646946764',
  paymentAccepted: 'Cash, Credit Card',
  parentOrganization: { '@id': 'https://www.tintoreriamimos.es/#organization' },
  ...(buildStoreAggregateRating('rua-venezuela')
    ? { aggregateRating: buildStoreAggregateRating('rua-venezuela') }
    : {}),
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Rúa de Venezuela, 29, Entreplanta',
    addressLocality: 'Vigo',
    postalCode: '36203',
    addressRegion: 'Pontevedra',
    addressCountry: 'ES',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 42.233117,
    longitude: -8.720276,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '09:30',
      closes: '13:30',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '16:30',
      closes: '19:30',
    },
  ],
};

export function getPageJsonLd(cleanPath: string, meta: RouteMeta): Record<string, unknown> {
  const breadcrumbItems: { name: string; url: string }[] = [
    { name: 'Inicio', url: 'https://www.tintoreriamimos.es/' },
  ];
  if (meta.breadcrumbParent) {
    breadcrumbItems.push(meta.breadcrumbParent);
  }
  if (cleanPath !== '/') {
    breadcrumbItems.push({ name: meta.breadcrumbName, url: meta.canonical });
  }

  const breadcrumbs = buildBreadcrumbSchema(breadcrumbItems);
  const graph: Record<string, unknown>[] = [breadcrumbs];

  if (cleanPath === '/') {
    graph.push(
      {
        '@type': 'WebSite',
        '@id': 'https://www.tintoreriamimos.es/#website',
        name: 'Tintorería Mimos Navia',
        url: 'https://www.tintoreriamimos.es/',
        publisher: { '@id': 'https://www.tintoreriamimos.es/#organization' },
      },
      ORGANIZATION_SCHEMA,
      TIENDA_NAVIA_SCHEMA,
      TIENDA_GREGORIO_ESPINO_SCHEMA,
      TIENDA_VENEZUELA_SCHEMA,
      {
        '@type': 'FAQPage',
        mainEntity: FAQ_PORTADA_SIN_PRECIOS.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/tienda-mimos-navia-vigo') {
    const naviaFaqs = [
      {
        pregunta: '¿Tengo que pedir cita previa para acudir a la tienda de Navia?',
        respuesta:
          'No, no necesitas cita previa. Puedes venir libremente dentro de nuestro horario habitual (lunes a viernes de 09:30 a 14:00 y de 16:00 a 20:00, y sábados de 10:00 a 13:30). Te atendemos directamente en el mostrador.',
      },
      {
        pregunta: '¿Cómo funciona el servicio de arreglos y costura en la tienda de Navia?',
        respuesta:
          'En Navia recepcionamos tus prendas de vestir (bajos de pantalón, cremalleras, composturas, estrechar, etc.) y tomamos nota de todas las especificaciones. Las prendas se trasladan a nuestros talleres propios de costura in situ (en Gregorio Espino y Venezuela) y te las entregamos de vuelta en Navia perfectamente planchadas y terminadas.',
      },
      {
        pregunta: '¿Se puede aparcar fácilmente cerca de la tienda en Teixugueiras?',
        respuesta:
          'Sí, Rúa das Teixugueiras dispone de un amplio bulevar con numerosas plazas de aparcamiento público en batería y en línea justo frente a la manzana de soportales. Puedes detenerte cómodamente para bajar o subir alfombras, mantas o lotes voluminosos de ropa.',
      },
      {
        pregunta: '¿Puedo entregar alfombras grandes de lana o seda en la tienda de Navia?',
        respuesta:
          'Por supuesto. La sede de Navia es punto de recepción de alfombras. Medimos tu alfombra en el mostrador, revisamos el estado de las fibras y coordinamos su limpieza especializada y secado controlado mediante taller especialista colaborador.',
      },
      {
        pregunta: '¿Cómo me avisáis cuando la ropa está lista para recoger?',
        respuesta:
          'Te notificamos de forma automática por WhatsApp o SMS en cuanto tus prendas salen de la sección de planchado y pasan nuestro control de calidad. Así no realizas ningún desplazamiento innecesario.',
      },
      {
        pregunta: '¿Qué formas de pago tenéis disponibles en el mostrador de Navia?',
        respuesta:
          'Aceptamos tarjeta de débito y crédito (contactless, móvil, Apple Pay, Google Pay) y dinero en efectivo (no se acepta Bizum). Entregamos siempre justificante y ticket oficial con IVA desglosado.',
      },
      {
        pregunta: '¿Puedo pedir que me entreguen en mi casa las prendas que dejé en Navia?',
        respuesta:
          'Sí. Navia coordina además nuestra flota propia de reparto a domicilio en Vigo y comarca. Si después prefieres recibir tus prendas, colada o alfombras directamente en tu casa u oficina, puedes solicitárnoslo por WhatsApp y acordamos la franja de entrega.',
      },
    ];
    graph.push(
      ORGANIZATION_SCHEMA,
      TIENDA_NAVIA_SCHEMA,
      {
        '@type': 'FAQPage',
        mainEntity: naviaFaqs.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/tienda-mimos-gregorio-espino-vigo') {
    const gregorioFaqs = [
      {
        pregunta: '¿Tengo que pedir cita previa para llevar prendas a arreglar o limpiar?',
        respuesta:
          'No, no hace falta cita previa en ningún momento. Puedes acudir libremente en nuestro horario de apertura (lunes a viernes de 09:30 a 13:30 y de 16:30 a 20:00, y sábados de 09:30 a 13:00). Te atenderemos directamente en el mostrador.',
      },
      {
        pregunta: '¿Se pueden probar las prendas en la tienda para tomar la medida del bajo?',
        respuesta:
          'Sí, por supuesto. Disponemos de espacio para que puedas probarte pantalones, faldas, vestidos o chaquetas, y nuestra modista tomará la medida exacta con alfileres según tus indicaciones y el calzado que vayas a utilizar.',
      },
      {
        pregunta: '¿Puedo entregar alfombras grandes viniendo en coche?',
        respuesta:
          'Sí, es una de las mayores comodidades de esta tienda. Justo en la bocacalle lateral de Rúa do Escultor Nogueira dispones de zona de carga y descarga a pocos metros de la puerta. Si nos avisas al llegar, nuestro personal te ayuda a bajarlas del vehículo.',
      },
      {
        pregunta: '¿Disponéis de servicio de arreglos express o urgentes?',
        respuesta:
          'Para arreglos sencillos como bajos de pantalón o cremalleras comunes podemos valorar un plazo exprés, pero siempre hay que preguntar primero en tienda/taller si es posible hacerlo según la carga de trabajo de ese momento.',
      },
      {
        pregunta: '¿Cómo me notificáis cuando las prendas están listas para recoger?',
        respuesta:
          'Te enviamos un aviso personalizado por WhatsApp o SMS en el mismo instante en que la prenda sale planchada y revisada por nuestro control de calidad. Así evitas viajes innecesarios.',
      },
      {
        pregunta: '¿Qué métodos de pago aceptáis en la tienda de Gregorio Espino?',
        respuesta:
          'Aceptamos pago con tarjeta de crédito/débito (contactless, Apple Pay, Google Pay) y dinero en efectivo (no se acepta Bizum). Entregamos siempre resguardo oficial con IVA desglosado.',
      },
      {
        pregunta: 'Si después no puedo desplazarme a recogerlas, ¿podéis llevármelas a casa?',
        respuesta:
          'Sí. Si por cualquier motivo prefieres que te entreguemos tus prendas limpias en tu domicilio o lugar de trabajo en Vigo, solo tienes que indicárnoslo por WhatsApp y coordinamos la entrega con nuestra furgoneta propia de reparto.',
      },
    ];
    graph.push(
      ORGANIZATION_SCHEMA,
      TIENDA_GREGORIO_ESPINO_SCHEMA,
      {
        '@type': 'FAQPage',
        mainEntity: gregorioFaqs.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/tienda-mimos-venezuela-vigo') {
    const venezuelaFaqs = [
      {
        pregunta: '¿Dónde está exactamente la tienda y cómo se entra a la entreplanta?',
        respuesta:
          'Estamos en Rúa de Venezuela, 29, Entreplanta (Santiago de Vigo, 36203 Vigo), a pocos minutos a pie de El Corte Inglés, Gran Vía y Urzáiz. En la acera verás nuestro cartel azul de Tintorería Arreglos Mimos junto al árbol y, al lado de la puerta del portal, la placa azul oficial de MIMOS que te guía hacia la entreplanta.',
      },
      {
        pregunta: '¿Cuál es el horario de Mimos Venezuela? ¿Abrís los sábados?',
        respuesta:
          'Atendemos de lunes a viernes de 09:30 a 13:30 y de 16:30 a 19:30. Los sábados, domingos y festivos esta tienda permanece cerrada. Si necesitas venir un sábado por la mañana, nuestras tiendas propias de Navia (10:00–13:30) y Gregorio Espino 42 (09:30–13:00) sí abren.',
      },
      {
        pregunta: '¿Tenéis taller propio de costura y probador en la tienda de Venezuela?',
        respuesta:
          'Sí. Contamos con taller propio de costura in situ con máquina industrial y espejo probador para tomar la medida exacta de bajos, estrechar o ensanchar prendas, cambiar cremalleras y ajustar vestidos o pantalones directamente en tienda.',
      },
      {
        pregunta: '¿Qué métodos de pago aceptáis en Mimos Venezuela? ¿Aceptáis Bizum?',
        respuesta:
          'En nuestra tienda de Rúa de Venezuela 29 aceptamos pago con tarjeta bancaria (contactless) y en efectivo. No se acepta Bizum en este establecimiento. Entregamos siempre tu resguardo oficial de depósito.',
      },
      {
        pregunta: '¿Dónde puedo aparcar si vengo en coche al centro con edredones o alfombras?',
        respuesta:
          'Justo enfrente de nuestro portal se encuentra el aparcamiento subterráneo de pago Parking Venezuela (accesos en Rúa de Venezuela 34–36), muy práctico para bajar prendas de abrigo, trajes, edredones o alfombras sin dar vueltas por el centro.',
      },
      {
        pregunta: '¿Necesito pedir cita previa o puedo pedir entrega a domicilio después?',
        respuesta:
          'No hace falta cita previa para entregar o probar prendas en horario de apertura. Y si tras dejar tu encargo en Rúa de Venezuela 29 prefieres recibirlo limpio en tu casa u oficina de Vigo, puedes coordinar la entrega a domicilio con Mimo por WhatsApp.',
      },
    ];
    graph.push(
      ORGANIZATION_SCHEMA,
      TIENDA_VENEZUELA_SCHEMA,
      {
        '@type': 'FAQPage',
        mainEntity: venezuelaFaqs.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/punto-mimos-dpasso-vigo') {
    const dpassoFaqs = [
      {
        pregunta: "¿Cómo funciona la entrega de ropa para Tintorería Mimos en D'Passo?",
        respuesta:
          "Llevas tus prendas (trajes, vestidos, abrigos, edredones, alfombras o colada familiar) a D'Passo en Camiño Espedrigada, 9 bajo, Vigo. Allí registran tu encargo con tu resguardo oficial y nuestra furgoneta traslada tus prendas a nuestra central en Navia (y las alfombras al taller especialista colaborador) para devolverlas listas y protegidas al punto.",
      },
      {
        pregunta: "¿Cuál es el horario de apertura de D'Passo en Vigo?",
        respuesta:
          'Atiende de lunes a viernes en horario partido de 09:30 a 13:30 y de 16:30 a 20:30. Los sábados, domingos y festivos permanece cerrado.',
      },
      {
        pregunta: "¿Se realizan arreglos de costura o composturas en D'Passo?",
        respuesta:
          "No. D'Passo actúa como punto colaborador oficial de recogida y entrega para tintorería, lavandería, planchado, colada familiar, ropa de hogar y alfombras, sin taller de costura en el local. Para arreglos de ropa contamos con talleres propios de costura in situ en Vigo (Rúa de Venezuela, 29 y Gregorio Espino, 42) además de recepción y entrega de arreglos en nuestra tienda de Navia.",
      },
      {
        pregunta: '¿Se pueden entregar edredones nórdicos y alfombras grandes en este punto?',
        respuesta:
          'Sí. En D’Passo recibimos edredones sintéticos y de plumón natural, mantas, colchas, cortinas y alfombras. Tratamos los edredones, mantas y cortinas en nuestra central de Navia y gestionamos las alfombras mediante taller especialista colaborador con secado controlado.',
      },
      {
        pregunta: '¿Los precios son los mismos que en las tiendas propias de Tintorería Mimos?',
        respuesta:
          'Sí. Se aplican exactamente las mismas tarifas oficiales de Tintorería Mimos que en nuestras 3 tiendas propias de Vigo, sin recargos por recepción ni transporte desde el punto colaborador.',
      },
      {
        pregunta: '¿Puedo consultar por WhatsApp antes de llevar la prenda o pedir entrega en casa?',
        respuesta:
          'Por supuesto. Puedes escribir directamente a Mimo por WhatsApp al 655 536 844 o llamar a D’Passo al 986 23 06 43. Si después prefieres que te entreguemos los encargos limpios en tu domicilio o trabajo en Vigo, también puedes coordinarlo con Mimo por WhatsApp.',
      },
    ];
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: "Punto Colaborador Oficial Tintorería Mimos en D'Passo (Vigo)",
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: { '@type': 'City', name: 'Vigo' },
        url: meta.canonical,
      },
      {
        '@type': 'FAQPage',
        mainEntity: dpassoFaqs.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/zonas/vigo') {
    const zonaVigo = ZONAS_SEO_LOCAL.find((z) => z.url === '/zonas/vigo');
    graph.push(
      ORGANIZATION_SCHEMA,
      TIENDA_NAVIA_SCHEMA,
      TIENDA_GREGORIO_ESPINO_SCHEMA,
      TIENDA_VENEZUELA_SCHEMA
    );
    if (zonaVigo?.preguntasFrecuentes && zonaVigo.preguntasFrecuentes.length > 0) {
      graph.push({
        '@type': 'FAQPage',
        mainEntity: zonaVigo.preguntasFrecuentes.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      });
    }
  } else if (cleanPath.startsWith('/zonas/')) {
    const zona = ZONAS_SEO_LOCAL.find((z) => z.url === cleanPath);
    if (zona) {
      graph.push(
        ORGANIZATION_SCHEMA,
        {
          '@type': 'Service',
          '@id': `${meta.canonical}#servicio`,
          name: meta.h1,
          description: meta.description,
          provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
          areaServed: { '@type': 'City', name: zona.localidad },
          url: meta.canonical,
        }
      );
      if (zona.preguntasFrecuentes && zona.preguntasFrecuentes.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: zona.preguntasFrecuentes.map((f) => ({
            '@type': 'Question',
            name: f.pregunta,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.respuesta,
            },
          })),
        });
      }
    }
  } else if (cleanPath === '/limpieza-alfombras-vigo') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: SERVICIO_ALFOMBRAS_DATA.h1,
        serviceType: 'Limpieza e higienización especializada de alfombras',
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || [
          { '@type': 'City', name: 'Vigo' },
          { '@type': 'City', name: 'Redondela' },
          { '@type': 'City', name: 'Gondomar' },
          { '@type': 'City', name: 'Ponteareas' },
          { '@type': 'City', name: 'O Porriño' },
          { '@type': 'City', name: 'Mos' },
          { '@type': 'City', name: 'Nigrán' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Tipos de alfombras valoradas',
          itemListElement: SERVICIO_ALFOMBRAS_DATA.tiposAlfombrasValoradas.map((tipo) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: tipo.titulo,
              description: tipo.descripcion,
            },
          })),
        },
        url: meta.canonical,
      },
      {
        '@type': 'FAQPage',
        mainEntity: SERVICIO_ALFOMBRAS_DATA.preguntasFrecuentes.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/reparacion-alfombras-vigo') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: SERVICIO_REPARACION_ALFOMBRAS_DATA.h1,
        serviceType:
          'Reparación y restauración artesanal de alfombras (flecos, festones y bordes)',
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || [
          { '@type': 'City', name: 'Vigo' },
          { '@type': 'City', name: 'Redondela' },
          { '@type': 'City', name: 'Gondomar' },
          { '@type': 'City', name: 'Ponteareas' },
          { '@type': 'City', name: 'O Porriño' },
          { '@type': 'City', name: 'Mos' },
          { '@type': 'City', name: 'Nigrán' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Especialidades de reparación y restauración de alfombras',
          itemListElement: SERVICIO_REPARACION_ALFOMBRAS_DATA.especialidades.map((esp) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: esp.titulo,
              description: esp.descripcion,
            },
          })),
        },
        url: meta.canonical,
      },
      {
        '@type': 'FAQPage',
        mainEntity: SERVICIO_REPARACION_ALFOMBRAS_DATA.preguntasFrecuentes.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/limpieza-pieles-cuero-vigo') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: SERVICIO_PIELES_DATA.h1,
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: { '@type': 'City', name: 'Vigo' },
        url: meta.canonical,
      },
      {
        '@type': 'FAQPage',
        mainEntity: SERVICIO_PIELES_DATA.preguntasFrecuentes.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/limpieza-vestidos-novia-ceremonia-vigo') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: SERVICIO_NOVIA_CEREMONIA_DATA.h1,
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || [
          { '@type': 'City', name: 'Vigo' },
          { '@type': 'City', name: 'Redondela' },
          { '@type': 'City', name: 'Gondomar' },
          { '@type': 'City', name: 'Ponteareas' },
          { '@type': 'City', name: 'O Porriño' },
        ],
        url: meta.canonical,
      },
      {
        '@type': 'FAQPage',
        mainEntity: SERVICIO_NOVIA_CEREMONIA_DATA.preguntasFrecuentes.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/textiles-hogar-vigo') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: SERVICIO_TEXTILES_HOGAR_DATA.h1,
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || [
          { '@type': 'City', name: 'Vigo' },
          { '@type': 'City', name: 'Redondela' },
          { '@type': 'City', name: 'Gondomar' },
          { '@type': 'City', name: 'Ponteareas' },
          { '@type': 'City', name: 'O Porriño' },
        ],
        url: meta.canonical,
      },
      {
        '@type': 'FAQPage',
        mainEntity: SERVICIO_TEXTILES_HOGAR_DATA.preguntasFrecuentes.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/limpieza-sofas-vigo') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: meta.h1,
        serviceType:
          'Limpieza e higienización de sofás, tapicerías y colchones a domicilio mediante inyección-extracción controlada y baja humedad',
        description: meta.description,
        image: meta.ogImage || 'https://www.tintoreriamimos.es/images/og/og-sofas-domicilio.jpg',
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || [
          { '@type': 'City', name: 'Vigo' },
          { '@type': 'City', name: 'Redondela' },
          { '@type': 'City', name: 'Gondomar' },
          { '@type': 'City', name: 'Ponteareas' },
          { '@type': 'City', name: 'O Porriño' },
          { '@type': 'City', name: 'Mos' },
          { '@type': 'City', name: 'Nigrán' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Piezas y tapicerías atendidas a domicilio en Vigo',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Sofás de 2, 3 o más plazas, chaiselongue y rinconeras a domicilio',
                description:
                  'Limpieza in situ de asientos, respaldos, reposabrazos, cojines y uniones mediante inyección-extracción controlada.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Sillones, butacas y descalzadoras tapizadas',
                description:
                  'Limpieza integral de frente, brazos, laterales y trasera tapizada directamente en la vivienda o local.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Sillas tapizadas de comedor, oficina y salas',
                description:
                  'Higienización de solo asiento o asiento y respaldo completo para hogares, oficinas, clínicas y hostelería.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Cabeceros tapizados, canapés y pufs',
                description:
                  'Limpieza de baja humedad para atenuar roces y polvo sin dañar la pared ni el bastidor.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Higienización de colchones a domicilio sin saturar viscoelástica',
                description:
                  'Aspirado profundo en seco, pretratamiento y extracción de baja humedad frente a ácaros y cercos en una o ambas caras accesibles.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Lavado de fundas desenfundables aptas en planta de Vigo',
                description:
                  'Revisión previa de etiqueta (W o P) y lavado en planta propia para evitar encogimientos en fundas desmontables.',
              },
            },
          ],
        },
        url: meta.canonical,
      },
      {
        '@type': 'FAQPage',
        mainEntity: SERVICIO_SOFAS_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/arreglos-de-ropa-vigo') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: meta.h1,
        serviceType:
          'Costura, composturas y arreglos de ropa, prendas de piel, bordados personalizados y confección de textiles del hogar',
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || [
          { '@type': 'City', name: 'Vigo' },
          { '@type': 'City', name: 'Gondomar' },
          { '@type': 'City', name: 'Ponteareas' },
          { '@type': 'City', name: 'O Porriño' },
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Catálogo de costura, arreglos y confección en Vigo',
          itemListElement: [
            ...SERVICIO_ARREGLOS_DATA.trabajosConfirmados.map((item) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: item.titulo,
                description: item.descripcion,
              },
            })),
            ...SERVICIO_ARREGLOS_DATA.especialidadesTallerPropio.map((esp) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: esp.titulo,
                description: esp.descripcion,
              },
            })),
            ...SERVICIO_ARREGLOS_DATA.confeccionHogar.map((conf) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: conf.titulo,
                description: conf.descripcion,
              },
            })),
          ],
        },
        url: meta.canonical,
      },
      {
        '@type': 'FAQPage',
        mainEntity: SERVICIO_ARREGLOS_DATA.preguntasFrecuentes.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/servicios-empresas') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: SERVICIO_EMPRESAS_B2B_DATA.h1,
        serviceType: 'Lavandería y tintorería para empresas, peluquerías, clínicas y uniformidad laboral',
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || [
          { '@type': 'City', name: 'Vigo' },
          { '@type': 'City', name: 'Redondela' },
          { '@type': 'City', name: 'Gondomar' },
          { '@type': 'City', name: 'Ponteareas' },
          { '@type': 'City', name: 'O Porriño' },
        ],
        url: meta.canonical,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: SERVICIO_EMPRESAS_B2B_DATA.sectoresTitulo,
          itemListElement: SERVICIO_EMPRESAS_B2B_DATA.sectores.map((sec) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: `${sec.etiqueta}: ${sec.titulo}`,
              description: sec.descripcion,
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: SERVICIO_EMPRESAS_B2B_DATA.preguntasFrecuentes.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/limpieza-incendios-siniestros-vigo') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: meta.h1,
        serviceType: 'Recuperación y descontaminación textil tras incendios, humo e inundaciones',
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || [
          { '@type': 'City', name: 'Vigo' },
          { '@type': 'City', name: 'Redondela' },
          { '@type': 'City', name: 'Gondomar' },
          { '@type': 'City', name: 'Ponteareas' },
          { '@type': 'City', name: 'O Porriño' },
        ],
        url: meta.canonical,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Protocolos técnicos de recuperación textil tras siniestros en Vigo',
          itemListElement: [
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Descontaminación y desodorización de ropa y textiles tras incendio, humo y hollín',
                description:
                  'Aspiración mecánica en seco, desengrase lipofílico, neutralización molecular y tratamiento en Dry Cleaning o Wet Cleaning según fibra y origen del residuo.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Rescate e higienización de textiles afectados por agua e inundaciones (Categorías 1 y 2)',
                description:
                  'Separación de tintes, lavado desinfectante y secado controlado en instalaciones de Vigo frente a la humedad ambiental.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Prueba técnica de viabilidad previa y lote prioritario de urgencia',
                description:
                  'Test puntual en prendas críticas antes de facturar el grueso del lote y adelanto de vestuario de trabajo o uniformes escolares.',
              },
            },
            {
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name: 'Expediente pericial Art. 38 LCS, certificado de pérdida total y factura oficial con CIF',
                description:
                  'Presupuesto previo cerrado tras revisar el lote, inventario desglosado, certificado técnico de prendas irrecuperables y factura oficial de Tintorería Mimos Navia, S.L. (CIF B27755925).',
              },
            },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: SERVICIO_SINIESTROS_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (meta.ogType === 'article') {
    const articulo = ARTICULOS_BLOG_RESUMEN.find((a) => a.url === cleanPath);
    if (articulo) {
      graph.push(
        ORGANIZATION_SCHEMA,
        {
          '@type': 'Article',
          '@id': `${meta.canonical}#article`,
          headline: articulo.titulo,
          description: meta.description,
          image: `https://www.tintoreriamimos.es${articulo.imagen}`,
          datePublished: articulo.fechaISO,
          dateModified: articulo.fechaISO,
          author: {
            '@type': 'Organization',
            name: 'Tintorería Mimos',
            url: 'https://www.tintoreriamimos.es/',
          },
          publisher: { '@id': 'https://www.tintoreriamimos.es/#organization' },
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': meta.canonical,
          },
        }
      );
      if (BLOG_FAQS_MAP[articulo.slug] && BLOG_FAQS_MAP[articulo.slug].length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: BLOG_FAQS_MAP[articulo.slug].map((f) => ({
            '@type': 'Question',
            name: f.pregunta,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.respuesta,
            },
          })),
        });
      }
    }
  } else if (cleanPath === '/limpieza-profesional-vigo') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: LIMPIEZA_PROFESIONAL_DATA.h1,
        serviceType: 'Limpieza periódica profesional de oficinas, comunidades de propietarios (LPH), clínicas y locales',
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || [
          { '@type': 'City', name: 'Vigo' },
          { '@type': 'City', name: 'Redondela' },
          { '@type': 'City', name: 'Gondomar' },
          { '@type': 'City', name: 'Ponteareas' },
          { '@type': 'City', name: 'O Porriño' },
        ],
        url: meta.canonical,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Áreas de limpieza profesional periódica en Vigo',
          itemListElement: LIMPIEZA_PROFESIONAL_DATA.areasLimpieza.map((area) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: `${area.etiqueta}: ${area.titulo}`,
              description: area.descripcion,
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: LIMPIEZA_PROFESIONAL_DATA.preguntasFrecuentes.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/limpieza-casas-vigo') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: LIMPIEZA_CASAS_DATA.h1,
        serviceType: 'Limpieza periódica y puntual de casas, pisos y viviendas particulares',
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || [
          { '@type': 'City', name: 'Vigo' },
          { '@type': 'City', name: 'Redondela' },
          { '@type': 'City', name: 'Nigrán' },
          { '@type': 'City', name: 'Gondomar' },
          { '@type': 'City', name: 'Mos' },
          { '@type': 'City', name: 'O Porriño' },
          { '@type': 'City', name: 'Ponteareas' },
        ],
        url: meta.canonical,
        offers: {
          '@type': 'Offer',
          url: meta.canonical,
          priceSpecification: {
            '@type': 'PriceSpecification',
            description: 'Valoración a medida previa consulta (servicio mínimo de 2 horas)',
          },
        },
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Modalidades de limpieza de casas particulares en Vigo',
          itemListElement: LIMPIEZA_CASAS_DATA.modalidades.map((m) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: m.titulo,
              description: m.descripcion,
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${meta.canonical}#faq`,
        mainEntity: LIMPIEZA_CASAS_DATA.preguntasFrecuentes.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else if (cleanPath === '/limpieza-apartamentos-turisticos-vigo') {
    graph.push(
      ORGANIZATION_SCHEMA,
      {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: APARTAMENTOS_TURISTICOS_DATA.h1,
        serviceType: 'Limpieza entre huéspedes y lavandería de lencería para apartamentos turísticos (VUT) en Vigo',
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || [
          { '@type': 'City', name: 'Vigo' },
          { '@type': 'City', name: 'Nigrán' },
          { '@type': 'City', name: 'Redondela' },
        ],
        url: meta.canonical,
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Modalidades operativas para Viviendas de Uso Turístico en Vigo',
          itemListElement: APARTAMENTOS_TURISTICOS_DATA.clavesDiferenciales.map((clave) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: clave.titulo,
              description: clave.detalle,
            },
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: APARTAMENTOS_TURISTICOS_DATA.preguntasFrecuentes.map((f) => ({
          '@type': 'Question',
          name: f.pregunta,
          acceptedAnswer: {
            '@type': 'Answer',
            text: f.respuesta,
          },
        })),
      }
    );
  } else {
    const servicio = SERVICIOS_MIMOS.find((s) => s.url === cleanPath);
    if (servicio) {
      const detalle = SERVICIO_DETALLE_ENRIQUECIDO[servicio.id];
      const serviceNode: Record<string, unknown> = {
        '@type': 'Service',
        '@id': `${meta.canonical}#servicio`,
        name: meta.h1,
        description: meta.description,
        provider: { '@id': 'https://www.tintoreriamimos.es/#organization' },
        areaServed: meta.areaServed || { '@type': 'City', name: 'Vigo' },
        url: meta.canonical,
      };
      if (detalle) {
        serviceNode.serviceType = servicio.titulo ?? meta.h1;
        serviceNode.hasOfferCatalog = {
          '@type': 'OfferCatalog',
          name: detalle.modalidadesTitulo,
          itemListElement: detalle.modalidades.map((m) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: m.titulo,
              description: m.descripcion,
            },
          })),
        };
      }
      graph.push(ORGANIZATION_SCHEMA, serviceNode);

      if (detalle && detalle.preguntasFrecuentes.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          mainEntity: detalle.preguntasFrecuentes.map((f) => ({
            '@type': 'Question',
            name: f.pregunta,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.respuesta,
            },
          })),
        });
      }
    } else {
      graph.push(ORGANIZATION_SCHEMA);
    }
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}

export function getPageSEO(pathname: string): PageSEOConfig {
  const canonicalPath = resolveCanonicalRoute(pathname);
  const cleanPath = canonicalPath.split('?')[0].split('#')[0] || '/';
  const meta = ROUTE_SEO_MAP[cleanPath];

  if (!meta) {
    return {
      title: 'Página no encontrada | Tintorería Mimos',
      description:
        'La página solicitada no existe o ha sido trasladada. Tintorería y lavandería profesional en Vigo con recogida a domicilio y 3 tiendas propias.',
      canonical: '',
      robots: 'noindex, nofollow',
      ogType: 'website',
      jsonLd: { '@context': 'https://schema.org', '@graph': [] },
    };
  }

  return {
    title: meta.title,
    description: meta.description,
    canonical: meta.canonical,
    robots: meta.robots,
    ogType: meta.ogType,
    jsonLd: getPageJsonLd(cleanPath, meta),
  };
}
