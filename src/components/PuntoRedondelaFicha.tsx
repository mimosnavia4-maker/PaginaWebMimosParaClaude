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

interface PuntoRedondelaFichaProps {
  onNavigate?: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  isModal?: boolean;
  onClose?: () => void;
}

export const PuntoRedondelaFicha: React.FC<PuntoRedondelaFichaProps> = ({
  onNavigate,
  isModal = false,
  onClose,
}) => {
  const punto: PuntoRegistro =
    REGISTROS_PUNTOS.find((p: PuntoRegistro) => p.id === 'punto-redondela') ??
    REGISTROS_PUNTOS[2];

  const storeStatus = getStoreStatusById('punto-redondela');
  const whatsappUrl = buildMimoWhatsAppUrl(
    'Hola, Mimo. Quiero hacer una consulta sobre el punto colaborador de Mimos Redondela en C/ José Regojo, 29 bajo.'
  );
  const mapsUrl = buildGoogleMapsUrl(punto);

  const faqItems = (
    ZONAS_SEO_LOCAL.find((z) => z.url === '/zonas/redondela')?.preguntasFrecuentes ?? []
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
      establishmentKindLabel="Punto Colaborador Oficial Mimos"
      heroEyebrow="Punto Colaborador Oficial · Redondela"
      isOpen={storeStatus.isOpen}
      statusText={storeStatus.statusText}
      pageTitle="Servicio de tintorería y lavandería Mimos en Redondela"
      modalTitle="Mimos Redondela"
      subtitle="Mimos Redondela · Punto Colaborador Oficial de Tintorería y Lavandería"
      lightboxSubtitle="Punto Colaborador Oficial Mimos · Redondela"
      fallbackIcon="handshake"
      photos={[
        {
          id: 'fachada1',
          buttonLabel: '1. Fachada',
          url: '/images/mimos-redondela/fachada-mimos-redondela.webp',
          width: 1024,
          height: 572,
          titulo: 'Fachada Principal y Rótulo Oficial',
          subtitulo: 'Entrada comercial de Mimos Redondela en C/ José Regojo, 29 bajo.',
          tag: 'Fachada Principal',
          detalle:
            'Entrada directa a cota cero en el casco urbano de Redondela. Punto colaborador oficial de Tintorería Mimos con recepción y entrega de todo tipo de prendas y textiles del hogar.',
        },
        {
          id: 'interior',
          buttonLabel: '2. Interior y Mostrador',
          url: '/images/mimos-redondela/interior-mostrador-mimos-redondela.webp',
          width: 1200,
          height: 670,
          titulo: 'Interior: Mostrador de Atención y Recepción',
          subtitulo: 'Mostrador de recepción y entrega de prendas atendido por profesionales.',
          tag: 'Interior & Mostrador',
          detalle:
            'Espacio higienizado, ordenado y acondicionado para la recepción, revisión y custodia de tus prendas con total garantía y mimo.',
        },
        {
          id: 'fachada2',
          buttonLabel: '3. Perspectiva Exterior',
          url: '/images/mimos-redondela/escaparate-acceso-mimos-redondela.webp',
          width: 1024,
          height: 572,
          titulo: 'Perspectiva Exterior y Acceso Peatonal',
          subtitulo: 'Escaparate y visibilidad comercial en C/ José Regojo (Redondela).',
          tag: 'Perspectiva y Calle',
          detalle:
            'Ubicación céntrica y cómoda para dejar o recoger tus prendas de tintorería y lavandería sin desplazarte hasta Vigo.',
        },
      ]}
      addressNode={
        <>
          <strong>{punto.direccion}</strong>, 36800 Redondela (Pontevedra).
        </>
      }
      quickSummaryLines={[
        {
          icon: 'clock',
          content: (
            <span className="font-semibold text-[#002147] tabular-nums block">
              L-V: 10:00-13:30 y 17:00-20:00 · Sáb: 10:00-13:00
            </span>
          ),
        },
        {
          icon: 'phone',
          content: (
            <>
              <span className="font-semibold text-[#002147] tabular-nums">
                {punto.telefonos_mostrados}
              </span>{' '}
              <span className="text-xs text-slate-600">(Atención telefónica del punto)</span>
            </>
          ),
        },
        {
          icon: 'shield',
          content: (
            <span className="text-[#13733B] font-medium">
              Precios oficiales y garantía Mimos sin sobrecoste alguno
            </span>
          ),
        },
      ]}
      whatsappUrl={whatsappUrl}
      whatsappButtonLabel="WhatsApp con Mimo"
      phoneHref={`+34${punto.telefono}`}
      phoneDisplay={punto.telefonos_mostrados}
      phoneButtonLabel="Llamar al punto"
      mapsUrl={mapsUrl}
      mapsButtonLabel="Cómo llegar (Google Maps)"
      shareUrlPath="/zonas/redondela"
      shareButtonTitle="Copiar enlace de esta ficha"
      highlightsSectionAriaLabel="Ventajas y características de Mimos Redondela"
      highlights={[
        {
          icon: 'map-pin',
          title: 'C/ José Regojo, 29 bajo',
          description:
            'Ubicado en el casco urbano de Redondela para entregar y recoger tus prendas sin desplazarte hasta Vigo.',
        },
        {
          icon: 'handshake',
          title: 'Punto Oficial Mimos',
          description:
            'Recepción directa de tintorería, edredones y ropa de hogar (para central de Navia) y alfombras (con taller especialista).',
        },
        {
          icon: 'truck',
          title: 'Ruta Propia Regular',
          description:
            'Nuestra furgoneta recoge y devuelve tus pedidos con regularidad desde nuestra planta central de Navia.',
        },
        {
          icon: 'shield',
          title: 'Mismas Tarifas de Vigo',
          description:
            'Tarifa oficial idéntica a la de nuestras tiendas propias de Vigo, con resguardo numerado y sin recargos.',
        },
      ]}
      scheduleTitle="Horario de Atención"
      scheduleSubtitle="Horario oficial de atención comercial en C/ José Regojo, 29 bajo"
      scheduleRows={[
        {
          day: 'Lunes a Viernes',
          note: 'Jornada partida',
          hours: ['10:00–13:30', '17:00–20:00'],
        },
        {
          day: 'Sábados',
          note: 'Mañanas',
          hours: ['10:00–13:00'],
        },
        {
          day: 'Domingos y festivos',
          note: 'Descanso semanal',
          hours: ['Cerrado'],
          muted: true,
        },
      ]}
      scheduleExtraLocationMeta={{
        address: 'C/ José Regojo, 29 bajo, 36800 Redondela.',
        phoneDisplay: '613 62 47 24',
      }}
      atelierPanel={{
        icon: 'shirt',
        title: 'Recepción Oficial de Tintorería & Lavandería',
        subtitle: 'Mismos acabados y precios oficiales que en nuestras tiendas propias de Vigo',
        badgeLabel: 'Central Mimos Navia',
        description: (
          <>
            En <strong>Mimos Redondela ({punto.direccion})</strong> puedes depositar tus prendas y
            textiles del hogar para su tratamiento en nuestra planta propia de Navia, así como
            alfombras para su gestión con taller especialista colaborador:
          </>
        ),
        items: [
          {
            title: 'Trajes, americanas y abrigos',
            description:
              'Limpieza en seco o acuosa, desmanchado manual y planchado profesional.',
          },
          {
            title: 'Edredones nórdicos y mantas',
            description: 'Lavado de gran capacidad, higienización y secado controlado.',
          },
          {
            title: 'Alfombras (consultar medidas)',
            description: 'Recepción en punto y gestión con taller especialista colaborador.',
          },
          {
            title: 'Colada familiar y ropa de hogar',
            description: 'Lavado y secado para sábanas, toallas, cortinas y ropa diaria.',
          },
          {
            title: 'Camisas y planchado profesional',
            description: 'Entrega en percha precintada o doblada lista para armario.',
          },
          {
            title: 'Entrega a domicilio opcional',
            description: 'Coordinación directa por WhatsApp al 655 536 844 en Redondela.',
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
        verifiedLabel: '100% Confirmado en Redondela',
        title: 'Servicios de Tintorería y Lavandería en Mimos Redondela',
        intro:
          'Recepción directa para vecinos del centro de Redondela, Vilavella y entorno de la alameda y el viaducto. Mismas tarifas oficiales que en Vigo, sin recargos por transporte.',
        cards: [
          {
            icon: 'shirt',
            title: 'Tintorería y Limpieza en Seco',
            description:
              'Trajes, americanas, abrigos y vestidos de fiesta o comunión tratados mediante limpieza en seco o acuosa y desmanchado manual en nuestra central de Navia.',
            bullets: [
              'Desmanchado artesanal en planta de Navia',
              'Planchado profesional y entrega precintada en percha',
            ],
          },
          {
            icon: 'layers',
            title: 'Edredones Nórdicos y Mantas',
            description:
              'Recepción de edredones sintéticos y de plumón natural, colchas y mantas tratadas en nuestras instalaciones de Navia con secado controlado para conservar su volumen.',
            bullets: [
              'Lavado e higienización para gran capacidad',
              'Secado completo y embolsado limpio listo para guardar',
            ],
          },
          {
            icon: 'sparkles',
            title: 'Punto Receptor de Alfombras',
            description:
              'Recepción de alfombras en C/ José Regojo, 29 bajo (consultando dimensiones). Se gestionan mediante taller especialista colaborador con secado controlado.',
            bullets: [
              'Limpieza y secado en taller especialista',
              'Entrega cómoda sin viajar en coche hasta Vigo',
            ],
          },
          {
            icon: 'clock',
            title: 'Colada Familiar & Planchado',
            description:
              'Lavado, secado y doblado para ropa de uso diario, toallas y sábanas, junto con planchado profesional de camisas y prendas de vestir.',
            bullets: [
              'Camisas planchadas en percha o dobladas',
              'Colada lista para colocar directamente en el armario',
            ],
          },
          {
            icon: 'shield',
            title: 'Cortinas y Textiles del Hogar',
            description:
              'Cuidado de cortinas, mantas y textiles domésticos en nuestras instalaciones de Navia, respetando composición y etiqueta de cada tejido.',
            bullets: [
              'Tratamiento en planta propia de Mimos Navia',
              'Sin arreglos de costura en el local de Redondela',
            ],
          },
          {
            icon: 'truck',
            title: 'Coordinación de Entrega a Domicilio',
            description:
              'Si entregas tus prendas en Redondela pero luego no puedes pasar a recogerlas, puedes escribir a Mimo por WhatsApp al 655 536 844 para coordinar la entrega en tu domicilio o trabajo.',
            bullets: [
              'Coordinación directa por WhatsApp con Mimo',
              'Cobertura en Redondela y alrededores',
            ],
          },
        ],
      }}
      planningSection={{
        eyebrow: 'Operativa Transparente',
        title: 'Cómo Funciona Cada Servicio desde Mimos Redondela',
        rightNote: 'Plazo confirmado según prenda y ruta periódica de recogida',
        columns: {
          col1: 'Servicio / Tipo de Prenda',
          col2: 'Dónde se procesa',
          col3: 'Recepción en Redondela',
          col4: 'Detalle Operativo',
        },
        rows: [
          {
            service: 'Trajes, abrigos y vestidos de fiesta o comunión',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Disponible',
            badgeTone: 'success',
            detail: 'Desmanchado manual, lavado en seco o acuoso y planchado en planta propia.',
          },
          {
            service: 'Edredones nórdicos, mantas y cortinas',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Disponible',
            badgeTone: 'success',
            detail: 'Lavado de gran capacidad y secado controlado; entrega limpia y protegida.',
          },
          {
            service: 'Colada familiar y planchado de camisas',
            primaryValue: 'Central Mimos Navia',
            badgeText: 'Disponible',
            badgeTone: 'success',
            detail: 'Lavado, secado, doblado y planchado con resguardo oficial numerado.',
          },
          {
            service: 'Limpieza de alfombras (consultando dimensiones)',
            primaryValue: 'Taller especialista colaborador',
            badgeText: 'Disponible',
            badgeTone: 'success',
            detail: 'Recepción en C/ José Regojo, 29 bajo y gestión con secado controlado.',
          },
          {
            service: 'Entrega a domicilio tras pasar por el punto',
            primaryValue: 'Ruta propia Tintorería Mimos',
            badgeText: 'Bajo coordinación',
            badgeTone: 'info',
            detail: 'Solicítalo por WhatsApp al 655 536 844 en Redondela o alrededores.',
          },
          {
            service: 'Arreglos de costura y composturas',
            primaryValue: 'Tiendas propias Mimos (Vigo)',
            badgeText: 'Solo en Vigo',
            badgeTone: 'neutral',
            detail: 'El punto de Redondela no dispone de costura; acude a Gregorio Espino, Venezuela o Navia.',
          },
        ],
      }}
      directionsSection={{
        eyebrow: 'Accesibilidad y Ubicación',
        title: 'Cómo Llegar a Mimos Redondela',
        intro:
          'En C/ José Regojo, 29 bajo (36800 Redondela), en pleno casco urbano para acercar o retirar tus prendas cómodamente.',
        cards: [
          {
            icon: 'car',
            title: 'En Coche y Parada Rápida',
            paragraph1: punto.aparcamiento,
            paragraph2:
              'Práctico para descargar edredones, bolsas de colada o alfombras sin desplazarte hasta Vigo.',
          },
          {
            icon: 'store',
            title: 'Desde el Casco Urbano',
            paragraph1:
              'Acceso cómodo para vecinos del centro de Redondela, Vilavella y el entorno de la alameda y el viaducto.',
            paragraph2:
              'Puedes conciliar la entrega y recogida en jornada de mañana y tarde de lunes a viernes, y sábados por la mañana.',
          },
          {
            icon: 'map-pin',
            title: 'Acceso Peatonal a Pie de Calle',
            paragraph1: (
              <>
                Entrada directa en <strong>{punto.direccion}</strong>, a cota cero desde la acera.
              </>
            ),
            paragraph2:
              'Atención presencial con resguardo oficial y precios idénticos a los de Vigo.',
          },
        ],
        gpsTitle: '¿Quieres que tu navegador te guíe hasta la puerta?',
        gpsSubtitle: `Coordenadas GPS: ${punto.latitud}, ${punto.longitud} · ${punto.direccion}, ${punto.localidad}`,
      }}
      faqSection={{
        title: 'Preguntas Frecuentes sobre el Punto de Redondela',
        items: faqItems,
      }}
      closingSection={{
        eyebrow: 'Mismos precios y garantía Mimos en Redondela',
        title: 'Entrega cómoda en C/ José Regojo, 29 bajo',
        description:
          'Nuestra furgoneta recoge y devuelve tus prendas tratadas en Vigo dentro de nuestra ruta periódica, con aviso cuando tu pedido está listo.',
        whatsappLabel: 'Consultar por WhatsApp',
        ositoSrc: '/images/ositos/osito-furgoneta.webp',
      }}
    />
  );
};
