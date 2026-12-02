import React, { useId, useState } from 'react';
import { Dialog } from './Dialog';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Sparkles,
  Scissors,
  CheckCircle2,
  Navigation,
  Car,
  Store,
  ExternalLink,
  ShieldCheck,
  X,
  Share2,
  Calendar,
  CreditCard,
  Bus,
  ChevronDown,
  Shirt,
  Maximize2,
  Check,
  Truck,
  Heart,
  Layers,
  HelpCircle,
  ArrowRight,
  Building2,
  Handshake,
  Footprints,
  AlertCircle,
  Star,
} from 'lucide-react';
import {
  GoogleReviewsCarouselSection,
  GoogleReviewCardItem,
} from './GoogleReviewsCarouselSection';
import { trackPhoneClick, trackWhatsAppClick } from '../utils/analytics';

export type SheetIconName =
  | 'building'
  | 'car'
  | 'sparkles'
  | 'shield'
  | 'scissors'
  | 'handshake'
  | 'clock'
  | 'footprints'
  | 'shirt'
  | 'layers'
  | 'truck'
  | 'store'
  | 'map-pin'
  | 'bus';

export interface SheetPhoto {
  id: string;
  buttonLabel: string;
  url: string;
  width: number;
  height: number;
  titulo: string;
  subtitulo: string;
  tag: string;
  detalle: string;
  fit?: 'cover' | 'contain';
}

export interface SheetHighlightCard {
  icon: SheetIconName;
  title: string;
  description: string;
}

export interface SheetScheduleRow {
  day: string;
  note: string;
  hours: string[];
  muted?: boolean;
  highlight?: boolean;
  highlightNote?: string;
}

export interface SheetFooterNote {
  type: 'payment' | 'receipt' | 'truck' | 'alert';
  content: React.ReactNode;
}

export interface SheetServiceCard {
  icon: SheetIconName;
  title: string;
  description: string;
  bullets: string[];
}

export interface SheetTableRow {
  service: string;
  primaryValue: string;
  badgeText?: string;
  badgeTone?: 'success' | 'info' | 'warning' | 'neutral';
  secondaryText?: string;
  detail: string;
}

export interface SheetPlanningCard {
  title: string;
  description: string;
}

export interface SheetAccessCard {
  icon: SheetIconName;
  title: string;
  paragraph1: React.ReactNode;
  paragraph2?: React.ReactNode;
  badges?: string[];
  link?: {
    label: string;
    href: string;
  };
}

export interface SheetFaqItem {
  question: string;
  answer: string;
}

export interface EstablishmentSheetProps {
  onNavigate?: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  isModal?: boolean;
  onClose?: () => void;
  storeId?: string;

  modalLabel: string;
  establishmentKindLabel: string;
  heroEyebrow: string;
  isOpen: boolean;
  statusText?: string;
  pageTitle: string;
  modalTitle: string;
  subtitle: string;

  photos: SheetPhoto[];
  lightboxSubtitle: string;
  fallbackIcon: 'building' | 'store' | 'handshake';

  reviewsJumpAnchor?: {
    targetId: string;
    label: string;
  };

  addressNode: React.ReactNode;
  quickSummaryLines?: Array<{
    icon: 'clock' | 'phone' | 'shield';
    content: React.ReactNode;
  }>;
  quickInfoBox?: Array<{
    icon: SheetIconName;
    content: React.ReactNode;
  }>;

  whatsappUrl: string;
  whatsappButtonLabel: string;
  phoneHref: string;
  phoneDisplay: string;
  phoneButtonLabel?: string;
  mapsUrl: string;
  mapsButtonLabel?: string;
  shareUrlPath: string;
  shareButtonTitle: string;

  highlightsSectionAriaLabel?: string;
  highlights?: SheetHighlightCard[];

  scheduleTitle: string;
  scheduleSubtitle: string;
  scheduleRows: SheetScheduleRow[];
  saturdayAltNotice?: React.ReactNode;
  scheduleFooterNotes?: SheetFooterNote[];
  scheduleExtraLocationMeta?: {
    address: string;
    phoneDisplay: string;
  };

  atelierPanel?: {
    icon: 'scissors' | 'shirt';
    title: string;
    subtitle: string;
    badgeLabel: string;
    description: React.ReactNode;
    items: Array<{ title: string; description: string }>;
    footer?: {
      kind: 'link' | 'warning-with-link';
      text: string;
      linkHref?: string;
      linkLabel?: string;
      closeModalOnNavigate?: boolean;
    };
  };

  confirmedServicesPanel?: {
    title: string;
    intro: string;
    services: string[];
    routeTitle: string;
    routeDescription: string;
  };

  servicesSection?: {
    kicker: string;
    verifiedLabel: string;
    title: string;
    intro: string;
    cards: SheetServiceCard[];
  };

  reviewsCarousel?: {
    id: string;
    title: string;
    subtitle: string;
    reviews: GoogleReviewCardItem[];
    ratingValue?: number | null;
    ratingDisplay?: string;
    reviewCountLabel?: string;
    googleReviewsHref: string;
    writeReviewHref?: string;
    trackAriaLabel: string;
  };

  planningSection?: {
    eyebrow: string;
    title: string;
    rightNote: string;
    columns?: {
      col1: string;
      col2: string;
      col3: string;
      col4: string;
    };
    rows?: SheetTableRow[];
    cards?: SheetPlanningCard[];
  };

  directionsSection?: {
    eyebrow: string;
    title: string;
    intro: string;
    cards: SheetAccessCard[];
    gpsTitle: string;
    gpsSubtitle: string;
  };

  faqSection: {
    title: string;
    subtitle?: string;
    items: SheetFaqItem[];
    bottomCrossLink?: {
      leadBold: string;
      text: string;
      href: string;
      label: string;
    };
  };

  closingSection: {
    eyebrow: string;
    title: string;
    description: React.ReactNode;
    whatsappLabel: string;
    ositoSrc: string;
  };
}

const renderSheetIcon = (name: SheetIconName, className = 'w-5 h-5') => {
  switch (name) {
    case 'building':
      return <Building2 className={className} aria-hidden="true" />;
    case 'car':
      return <Car className={className} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'scissors':
      return <Scissors className={className} aria-hidden="true" />;
    case 'handshake':
      return <Handshake className={className} aria-hidden="true" />;
    case 'clock':
      return <Clock className={className} aria-hidden="true" />;
    case 'footprints':
      return <Footprints className={className} aria-hidden="true" />;
    case 'shirt':
      return <Shirt className={className} aria-hidden="true" />;
    case 'layers':
      return <Layers className={className} aria-hidden="true" />;
    case 'truck':
      return <Truck className={className} aria-hidden="true" />;
    case 'store':
      return <Store className={className} aria-hidden="true" />;
    case 'map-pin':
      return <MapPin className={className} aria-hidden="true" />;
    case 'bus':
      return <Bus className={className} aria-hidden="true" />;
  }
};

export const EstablishmentSheet: React.FC<EstablishmentSheetProps> = ({
  onNavigate,
  isModal = false,
  onClose,
  storeId,
  modalLabel,
  establishmentKindLabel,
  heroEyebrow,
  isOpen,
  statusText,
  pageTitle,
  modalTitle,
  subtitle,
  photos,
  lightboxSubtitle,
  fallbackIcon,
  reviewsJumpAnchor,
  addressNode,
  quickSummaryLines,
  quickInfoBox,
  whatsappUrl,
  whatsappButtonLabel,
  phoneHref,
  phoneDisplay,
  phoneButtonLabel,
  mapsUrl,
  mapsButtonLabel = 'Cómo llegar (Google Maps)',
  shareUrlPath,
  shareButtonTitle,
  highlightsSectionAriaLabel,
  highlights,
  scheduleTitle,
  scheduleSubtitle,
  scheduleRows,
  saturdayAltNotice,
  scheduleFooterNotes,
  scheduleExtraLocationMeta,
  atelierPanel,
  confirmedServicesPanel,
  servicesSection,
  reviewsCarousel,
  planningSection,
  directionsSection,
  faqSection,
  closingSection,
}) => {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const uid = useId();
  const advantagesHeadingId = `${uid}-ventajas`;
  const servicesHeadingId = `${uid}-servicios`;
  const planningHeadingId = `${uid}-plazos`;
  const directionsHeadingId = `${uid}-llegar`;
  const faqHeadingId = `${uid}-faq`;
  const closingHeadingId = `${uid}-confianza`;

  const activePhoto = photos[activePhotoIndex] ?? photos[0];
  const normalizedPhoneHref = `tel:${phoneHref.replace(/\s+/g, '')}`;

  const fallbackCopyText = (text: string): boolean => {
    if (typeof document === 'undefined') return false;
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      return ok;
    } catch {
      return false;
    }
  };

  const markShareCopied = () => {
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2500);
  };

  const handleShare = () => {
    if (typeof window === 'undefined') return;
    const shareUrl = window.location.origin + shareUrlPath;
    const isMobileBrowser =
      typeof navigator !== 'undefined' &&
      typeof navigator.share === 'function' &&
      /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);

    if (isMobileBrowser) {
      navigator
        .share({ title: pageTitle, url: shareUrl })
        .catch((err) => {
          if (err && err.name === 'AbortError') return;
          if (navigator.clipboard?.writeText) {
            navigator.clipboard.writeText(shareUrl).then(markShareCopied).catch(() => {
              if (fallbackCopyText(shareUrl)) markShareCopied();
            });
          } else if (fallbackCopyText(shareUrl)) {
            markShareCopied();
          }
        });
      return;
    }

    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(shareUrl)
        .then(markShareCopied)
        .catch(() => {
          if (fallbackCopyText(shareUrl)) markShareCopied();
        });
    } else if (fallbackCopyText(shareUrl)) {
      markShareCopied();
    }
  };

  const ctaHeroZone = isModal ? 'point_modal' : 'hero';
  const ctaClosingZone = isModal ? 'point_modal' : 'page_content';
  const trackOptions = storeId ? { store_id: storeId } : undefined;

  const handleInternalLink = (
    href: string,
    e: React.MouseEvent<HTMLAnchorElement>,
    closeOnNav = false
  ) => {
    if (closeOnNav && onClose) {
      onClose();
    }
    if (onNavigate) {
      onNavigate(href, e);
    }
  };

  const FallbackIconEl =
    fallbackIcon === 'building'
      ? Building2
      : fallbackIcon === 'handshake'
        ? Handshake
        : Store;

  const badgeClassForTone = (tone: SheetTableRow['badgeTone']) => {
    switch (tone) {
      case 'success':
        return 'bg-[#F0F9F3] text-[#13733B] border border-[#13733B]/20';
      case 'warning':
        return 'bg-[#FFF8F5] text-[#9E440E] border border-[#9E440E]/25';
      case 'info':
        return 'bg-[#F4F9FE] text-[#0C65A1] border border-[#0C65A1]/20';
      default:
        return 'bg-[#FAF9F6] text-slate-700 border border-slate-200/80';
    }
  };

  return (
    <div className="space-y-8 sm:space-y-10 text-[#002147]">
      {/* Barra superior de cierre en modo modal */}
      {isModal && onClose && (
        <div className="flex items-center justify-between px-5 sm:px-6 pt-5 pb-3.5 border-b border-slate-200/80 bg-[#FAF9F6] rounded-t-2xl">
          <span className="text-xs font-semibold text-[#002147] uppercase tracking-[0.06em]">
            {modalLabel}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="w-11 h-11 inline-flex items-center justify-center rounded-full bg-white border border-slate-200/90 hover:border-[#002147] text-[#002147] transition-colors cursor-pointer"
            aria-label="Cerrar ficha"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Lightbox accesible */}
      <Dialog
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        ariaLabel="Visor de fotografía a pantalla completa"
        maxWidthClass="max-w-4xl"
        className="bg-white border-slate-200 rounded-2xl"
      >
        <button
          type="button"
          onClick={() => setLightboxOpen(false)}
          className="absolute top-4 right-4 z-20 w-11 h-11 inline-flex items-center justify-center rounded-full bg-white hover:bg-[#FAF9F6] text-[#002147] border border-slate-300 transition-colors cursor-pointer"
          aria-label="Cerrar visor"
        >
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
        <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full bg-[#FAF9F6] flex items-center justify-center">
          {!failedPhotos[activePhoto.id] ? (
            <img
              src={activePhoto.url}
              alt={activePhoto.titulo}
              width={activePhoto.width}
              height={activePhoto.height}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setFailedPhotos((prev) => ({ ...prev, [activePhoto.id]: true }))}
              className="max-h-[75dvh] w-full object-contain"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#FAF9F6] text-[#002147]">
              <FallbackIconEl className="w-10 h-10 text-[#0C65A1] mb-3" aria-hidden="true" />
              <p className="text-sm font-semibold">{activePhoto.titulo}</p>
              <p className="text-xs text-slate-600 mt-1 max-w-md">{activePhoto.subtitulo}</p>
            </div>
          )}
        </div>
        <div className="p-4 sm:p-6 bg-white border-t border-slate-200/80 text-[#002147]">
          <p className="text-xs font-semibold text-[#0C65A1] mb-1">
            {activePhoto.tag} · {lightboxSubtitle}
          </p>
          <p className="font-editorial-display text-base sm:text-lg font-medium text-[#002147]">
            {activePhoto.titulo}
          </p>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">{activePhoto.subtitulo}</p>
          <p className="text-xs text-slate-600 mt-2.5 border-t border-slate-200/70 pt-2.5">
            {activePhoto.detalle}
          </p>
        </div>
      </Dialog>

      {/* 1. CABECERA EDITORIAL CON FOTOGRAFÍA REAL Y DATOS OPERATIVOS */}
      <section className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Columna Derecha en escritorio / Primera en móvil: Galería va 2ª en móvil para priorizar título, estado y contacto */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-between bg-[#FAF9F6]">
            <div>
              <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden group bg-[#F4F9FE]">
                {!failedPhotos[activePhoto.id] ? (
                  <img
                    src={activePhoto.url}
                    alt={activePhoto.titulo}
                    width={activePhoto.width}
                    height={activePhoto.height}
                    fetchPriority="high"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedPhotos((prev) => ({ ...prev, [activePhoto.id]: true }))
                    }
                    className={`w-full h-full transition-transform duration-500 ${
                      activePhoto.fit === 'contain'
                        ? 'object-contain bg-[#F4F9FE]'
                        : 'object-cover group-hover:scale-[1.02]'
                    }`}
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#F4F9FE] text-[#002147]">
                    <FallbackIconEl className="w-10 h-10 text-[#0C65A1] mb-2" aria-hidden="true" />
                    <p className="text-sm font-semibold">{activePhoto.titulo}</p>
                    <p className="text-xs text-slate-600 mt-1 max-w-md">
                      {activePhoto.subtitulo}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Ampliar foto a pantalla completa"
                  className="absolute top-3 right-3 z-10 inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full bg-white/95 hover:bg-white text-[#002147] text-xs font-semibold border border-slate-200/90 transition-colors cursor-pointer"
                  title="Ampliar foto a pantalla completa"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-[#0C65A1]" aria-hidden="true" />
                  <span className="hidden sm:inline">Ampliar foto</span>
                </button>
              </div>

              {/* Pie de foto editorial debajo de la imagen */}
              <div className="px-4 sm:px-6 py-3.5 bg-[#FAF9F6] border-t border-slate-200/70">
                <p className="text-[11px] font-semibold text-[#0C65A1] uppercase tracking-[0.06em]">
                  {establishmentKindLabel} · {activePhoto.tag}
                </p>
                <p className="text-sm sm:text-base font-semibold text-[#002147] mt-0.5 leading-snug">
                  {activePhoto.titulo}
                </p>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                  {activePhoto.subtitulo}
                </p>
              </div>
            </div>

            {/* Selector de fotografías */}
            <div className="p-3 sm:px-6 bg-white border-t border-slate-200/70 flex flex-wrap sm:flex-nowrap items-center gap-2 sm:overflow-x-auto">
              <span className="text-xs font-semibold text-slate-600 pr-1 shrink-0">
                Fotos reales:
              </span>
              {photos.map((photo, idx) => {
                const isActive = idx === activePhotoIndex;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setActivePhotoIndex(idx)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full text-xs font-semibold transition-colors shrink-0 border cursor-pointer ${
                      isActive
                        ? 'bg-[#002147] text-white border-[#002147]'
                        : 'bg-[#FAF9F6] text-[#002147] border-slate-200/90 hover:border-[#0C65A1] hover:bg-[#F4F9FE]'
                    }`}
                  >
                    <span>{photo.buttonLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Columna Derecha en escritorio / Primera en móvil: Datos Operativos y Acciones */}
          <div className="order-1 lg:order-2 lg:col-span-5 p-6 sm:p-8 flex flex-col gap-5 bg-white border-b lg:border-b-0 lg:border-l border-slate-200/80">
            <div className="order-1">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-semibold text-[#0C65A1] uppercase tracking-[0.06em]">
                  {heroEyebrow}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#002147]">
                  <span
                    aria-hidden="true"
                    className={`w-2 h-2 rounded-full shrink-0 ${
                      isOpen ? 'bg-[#13733B]' : 'bg-slate-400'
                    }`}
                  />
                  <span>{statusText || (isOpen ? 'Abierto ahora' : 'Cerrado ahora')}</span>
                </span>
              </div>

              {isModal ? (
                <h2
                  id="modal-ficha-titulo"
                  className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.12]"
                >
                  {modalTitle}
                </h2>
              ) : (
                <h1 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] leading-[1.12]">
                  {pageTitle}
                </h1>
              )}

              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                {subtitle}
              </p>

              {reviewsJumpAnchor && (
                <div className="mt-3">
                  <button
                    type="button"
                    onClick={() =>
                      document
                        .getElementById(reviewsJumpAnchor.targetId)
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                    }
                    className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-[#F4F9FE] border border-slate-200/90 hover:border-[#0C65A1] text-[#002147] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <Star
                      className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{reviewsJumpAnchor.label}</span>
                  </button>
                </div>
              )}

              <p className="mt-4 text-xs sm:text-[13px] text-slate-700 flex items-start gap-2 leading-relaxed">
                <MapPin className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{addressNode}</span>
              </p>
            </div>

            {/* Notas operativas y de entorno: debajo de acciones en móvil, debajo de dirección en escritorio */}
            {(quickSummaryLines?.length || quickInfoBox?.length) && (
              <div className="order-3 lg:order-2 space-y-3 text-xs sm:text-[13px]">
                {quickSummaryLines && quickSummaryLines.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    {quickSummaryLines.map((line, i) => (
                      <div key={i} className="flex items-start gap-2 text-slate-700">
                        {line.icon === 'clock' && (
                          <Clock className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                        )}
                        {line.icon === 'phone' && (
                          <Phone className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
                        )}
                        {line.icon === 'shield' && (
                          <ShieldCheck className="w-4 h-4 text-[#13733B] shrink-0 mt-0.5" aria-hidden="true" />
                        )}
                        <div className="leading-relaxed">{line.content}</div>
                      </div>
                    ))}
                  </div>
                )}

                {quickInfoBox && quickInfoBox.length > 0 && (
                  <div className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-2">
                    {quickInfoBox.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-slate-700 leading-relaxed">
                        {renderSheetIcon(
                          item.icon,
                          `w-4 h-4 shrink-0 mt-0.5 ${
                            item.icon === 'car' ? 'text-[#13733B]' : 'text-[#0C65A1]'
                          }`
                        )}
                        <span>{item.content}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Acciones de contacto directo: arriba en móvil (tras dirección) y abajo en escritorio */}
            <div className="order-2 lg:order-3 lg:mt-auto space-y-2.5 pt-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick(shareUrlPath, ctaHeroZone, trackOptions)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-sm py-3 px-4 rounded-full transition-colors text-center"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{whatsappButtonLabel}</span>
                </a>

                <a
                  href={normalizedPhoneHref}
                  onClick={() => trackPhoneClick(shareUrlPath, ctaHeroZone, trackOptions)}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-white hover:bg-[#002147] text-[#002147] hover:text-white font-semibold text-sm py-3 px-4 rounded-full border border-[#002147] transition-colors group tabular-nums text-center"
                >
                  <Phone
                    className="w-4 h-4 text-[#0C65A1] group-hover:text-white transition-colors shrink-0"
                    aria-hidden="true"
                  />
                  <span>{phoneButtonLabel ?? `Llamar: ${phoneDisplay}`}</span>
                </a>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#F4F9FE] hover:bg-white text-[#002147] border border-slate-300 hover:border-[#002147] font-medium text-xs py-2.5 px-4 rounded-full transition-colors text-center"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#0C65A1] shrink-0" aria-hidden="true" />
                  <span>{mapsButtonLabel}</span>
                  <ExternalLink className="w-3 h-3 opacity-65 shrink-0" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleShare}
                  aria-live="polite"
                  aria-label={copiedShare ? 'Enlace copiado al portapapeles' : shareButtonTitle}
                  className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2.5 rounded-full border border-slate-300 hover:border-[#002147] bg-white text-xs font-medium text-[#002147] hover:bg-[#FAF9F6] transition-colors cursor-pointer shrink-0"
                  title={shareButtonTitle}
                >
                  {copiedShare ? (
                    <Check className="w-3.5 h-3.5 text-[#13733B]" aria-hidden="true" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5 text-[#0C65A1]" aria-hidden="true" />
                  )}
                  <span className={copiedShare ? 'text-[#13733B] font-semibold' : 'hidden sm:inline'}>
                    {copiedShare ? '¡Copiado!' : 'Compartir'}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PUNTOS FUERTES */}
      {highlights && highlights.length > 0 && (
        <section
          aria-labelledby={advantagesHeadingId}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          <h2 id={advantagesHeadingId} className="sr-only">
            {highlightsSectionAriaLabel || 'Ventajas y características principales'}
          </h2>
          {highlights.map((card, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-white border border-slate-200/80 flex flex-col justify-between gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-[#F4F9FE] border border-slate-200/70 text-[#0C65A1] flex items-center justify-center shrink-0">
                {renderSheetIcon(card.icon, 'w-5 h-5')}
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#002147]">{card.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{card.description}</p>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* 3. HORARIO DETALLADO + TALLER / SERVICIOS CONFIRMADOS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Horario */}
        <section className="lg:col-span-5 bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/80 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#F4F9FE] border border-slate-200/70 text-[#0C65A1] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-editorial-display text-lg font-medium text-[#002147]">
                  {scheduleTitle}
                </h2>
                <p className="text-xs text-slate-600">{scheduleSubtitle}</p>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              {scheduleRows.map((row, idx) => (
                <div
                  key={idx}
                  className={`p-3.5 rounded-2xl border flex justify-between items-center gap-3 ${
                    row.highlight
                      ? 'bg-[#F4F9FE] border-[#0C65A1]/25'
                      : row.muted
                        ? 'bg-[#FAF9F6] border-slate-200/70 text-slate-600'
                        : 'bg-[#FAF9F6] border-slate-200/80'
                  }`}
                >
                  <div>
                    <span
                      className={
                        row.muted ? 'font-medium text-slate-600' : 'font-semibold text-[#002147]'
                      }
                    >
                      {row.day}
                    </span>
                    <p
                      className={`text-[11px] mt-0.5 ${
                        row.highlightNote
                          ? 'text-[#13733B] font-semibold'
                          : 'text-slate-600'
                      }`}
                    >
                      {row.highlightNote || row.note}
                    </p>
                  </div>
                  <div
                    className={`text-right font-mono tabular-nums ${
                      row.muted ? 'font-medium text-slate-600' : 'font-semibold text-[#002147]'
                    }`}
                  >
                    {row.hours.map((h, hIdx) => (
                      <div key={hIdx}>{h}</div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {saturdayAltNotice && (
              <div className="mt-3 p-3.5 rounded-2xl bg-[#F4F9FE] border border-slate-200/80 text-xs text-slate-700 leading-relaxed">
                {saturdayAltNotice}
              </div>
            )}
          </div>

          {(scheduleFooterNotes?.length || scheduleExtraLocationMeta) && (
            <div className="mt-6 pt-4 border-t border-slate-200/80 space-y-2.5">
              {scheduleFooterNotes?.map((note, idx) => {
                if (note.type === 'alert') {
                  return (
                    <div
                      key={idx}
                      className="flex items-start gap-2 text-xs text-[#9E440E] bg-[#FFF8F5] border border-[#9E440E]/25 rounded-2xl px-3.5 py-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#9E440E]" aria-hidden="true" />
                      <span className="leading-relaxed">{note.content}</span>
                    </div>
                  );
                }
                const IconComp =
                  note.type === 'payment'
                    ? CreditCard
                    : note.type === 'truck'
                      ? Truck
                      : ShieldCheck;
                const iconColor =
                  note.type === 'receipt' ? 'text-[#13733B]' : 'text-[#0C65A1]';
                return (
                  <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                    <IconComp className={`w-4 h-4 ${iconColor} shrink-0 mt-0.5`} aria-hidden="true" />
                    <span className="leading-relaxed">{note.content}</span>
                  </div>
                );
              })}

              {scheduleExtraLocationMeta && (
                <div className="text-xs text-slate-600 space-y-1">
                  <p>
                    <strong className="text-[#002147]">Ubicación:</strong>{' '}
                    {scheduleExtraLocationMeta.address}
                  </p>
                  <p className="tabular-nums">
                    <strong className="text-[#002147]">Teléfono:</strong>{' '}
                    {scheduleExtraLocationMeta.phoneDisplay}
                  </p>
                </div>
              )}
            </div>
          )}
        </section>

        {/* Bloque derecho: Taller in situ / recepción costura OR Servicios confirmados */}
        {atelierPanel && (
          <section className="lg:col-span-7 bg-[#F4F9FE] rounded-2xl p-6 sm:p-7 border border-slate-200/80 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white border border-slate-200/80 text-[#0C65A1] flex items-center justify-center shrink-0">
                    {atelierPanel.icon === 'shirt' ? (
                      <Shirt className="w-5 h-5" aria-hidden="true" />
                    ) : (
                      <Scissors className="w-5 h-5" aria-hidden="true" />
                    )}
                  </div>
                  <div>
                    <h2 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                      {atelierPanel.title}
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5">{atelierPanel.subtitle}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#0C65A1] tracking-wide">
                  {atelierPanel.badgeLabel}
                </span>
              </div>

              <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed mb-4">
                {atelierPanel.description}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {atelierPanel.items.map((elem, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-2xl bg-white border border-slate-200/80 flex items-start gap-2.5"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#0C65A1] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold text-[#002147] leading-tight">
                        {elem.title}
                      </p>
                      <p className="text-[11px] sm:text-xs text-slate-600 mt-1 leading-snug">
                        {elem.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {atelierPanel.footer && (
              <div className="mt-5 pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-700 font-medium flex items-center gap-1.5">
                  {atelierPanel.footer.kind === 'warning-with-link' && (
                    <Scissors className="w-3.5 h-3.5 text-[#0C65A1] shrink-0" aria-hidden="true" />
                  )}
                  <span>{atelierPanel.footer.text}</span>
                </span>
                {atelierPanel.footer.linkHref && atelierPanel.footer.linkLabel && (
                  <a
                    href={atelierPanel.footer.linkHref}
                    onClick={(e) =>
                      handleInternalLink(
                        atelierPanel.footer!.linkHref!,
                        e,
                        atelierPanel.footer!.closeModalOnNavigate ?? true
                      )
                    }
                    className="inline-flex items-center gap-1.5 min-h-[44px] text-xs font-semibold text-[#0C65A1] hover:underline"
                  >
                    <span>{atelierPanel.footer.linkLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </section>
        )}

        {confirmedServicesPanel && (
          <section className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <Sparkles className="w-5 h-5 text-[#0C65A1]" aria-hidden="true" />
                <h2 className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]">
                  {confirmedServicesPanel.title}
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 mb-5 leading-relaxed">
                {confirmedServicesPanel.intro}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {confirmedServicesPanel.services.map((serv, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#13733B] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-xs sm:text-sm font-semibold text-[#002147]">
                      {serv}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-4 rounded-2xl bg-[#F4F9FE] border border-slate-200/80 text-xs text-[#002147] flex items-start gap-3">
              <Truck className="w-5 h-5 text-[#0C65A1] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="font-semibold mb-0.5">{confirmedServicesPanel.routeTitle}</p>
                <p className="text-slate-600 leading-relaxed">
                  {confirmedServicesPanel.routeDescription}
                </p>
              </div>
            </div>
          </section>
        )}
      </div>

      {/* 4. CATÁLOGO DE SERVICIOS (6 TARJETAS) */}
      {servicesSection && (
        <section
          aria-labelledby={servicesHeadingId}
          className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-6"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1] mb-1.5">
              {servicesSection.kicker} · {servicesSection.verifiedLabel}
            </p>
            <h2
              id={servicesHeadingId}
              className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] tracking-[-0.02em]"
            >
              {servicesSection.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl mt-1.5 leading-relaxed">
              {servicesSection.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {servicesSection.cards.map((card, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <div className="w-9 h-9 rounded-full bg-white border border-slate-200/80 text-[#0C65A1] flex items-center justify-center shrink-0">
                      {renderSheetIcon(card.icon, 'w-4 h-4')}
                    </div>
                    <h3 className="text-sm font-semibold text-[#002147]">{card.title}</h3>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.description}</p>
                </div>
                <ul className="text-xs text-slate-700 space-y-1.5 border-t border-slate-200/70 pt-3">
                  {card.bullets.map((b, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-1.5">
                      <Check
                        className="w-3.5 h-3.5 text-[#13733B] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4B. RESEÑAS REALES EN GOOGLE (solo Gregorio Espino y Venezuela) */}
      {reviewsCarousel && (
        <GoogleReviewsCarouselSection
          id={reviewsCarousel.id}
          variant="card"
          title={reviewsCarousel.title}
          subtitle={reviewsCarousel.subtitle}
          reviews={reviewsCarousel.reviews}
          ratingValue={reviewsCarousel.ratingValue}
          ratingDisplay={reviewsCarousel.ratingDisplay}
          reviewCountLabel={reviewsCarousel.reviewCountLabel}
          googleReviewsHref={reviewsCarousel.googleReviewsHref}
          googleButtonLabel="Ver ficha en Google Maps"
          writeReviewHref={reviewsCarousel.writeReviewHref}
          writeReviewLabel="Dejar una reseña"
          trackAriaLabel={reviewsCarousel.trackAriaLabel}
        />
      )}

      {/* 5. PLAZOS Y OPERATIVA */}
      {planningSection && (
        <section
          aria-labelledby={planningHeadingId}
          className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-5"
        >
          <div className="flex flex-wrap items-end justify-between gap-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1] inline-flex items-center gap-1.5 mb-1">
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>{planningSection.eyebrow}</span>
              </p>
              <h2
                id={planningHeadingId}
                className="font-editorial-display text-lg sm:text-xl font-medium text-[#002147]"
              >
                {planningSection.title}
              </h2>
            </div>
            <span className="text-xs text-slate-600">{planningSection.rightNote}</span>
          </div>

          {planningSection.rows && planningSection.columns && (
            <>
              {/* Tarjetas apiladas en móvil para lectura sin scroll horizontal */}
              <div className="space-y-3 md:hidden">
                {planningSection.rows.map((row, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-2 text-xs"
                  >
                    <p className="font-semibold text-[#002147] text-sm">{row.service}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-slate-700 font-semibold tabular-nums">
                        {row.primaryValue}
                      </span>
                      {row.badgeText ? (
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${badgeClassForTone(
                            row.badgeTone
                          )}`}
                        >
                          {row.badgeText}
                        </span>
                      ) : (
                        <span className="text-slate-600">{row.secondaryText}</span>
                      )}
                    </div>
                    <p className="text-slate-600 leading-relaxed border-t border-slate-200/70 pt-2">
                      {row.detail}
                    </p>
                  </div>
                ))}
              </div>

              {/* Tabla completa en tablet/escritorio */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-slate-200 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#002147]">
                      <th className="py-3 px-3">{planningSection.columns.col1}</th>
                      <th className="py-3 px-3">{planningSection.columns.col2}</th>
                      <th className="py-3 px-3">{planningSection.columns.col3}</th>
                      <th className="py-3 px-3">{planningSection.columns.col4}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200/80">
                    {planningSection.rows.map((row, idx) => (
                      <tr key={idx}>
                        <td className="py-3.5 px-3 font-semibold text-[#002147]">
                          {row.service}
                        </td>
                        <td className="py-3.5 px-3 text-slate-700 font-medium tabular-nums">
                          {row.primaryValue}
                        </td>
                        <td className="py-3.5 px-3">
                          {row.badgeText ? (
                            <span
                              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold tabular-nums ${badgeClassForTone(
                                row.badgeTone
                              )}`}
                            >
                              {row.badgeText}
                            </span>
                          ) : (
                            <span className="text-xs text-slate-600">{row.secondaryText}</span>
                          )}
                        </td>
                        <td className="py-3.5 px-3 text-xs text-slate-600 leading-relaxed">
                          {row.detail}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}

          {planningSection.cards && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
              {planningSection.cards.map((card, idx) => (
                <div
                  key={idx}
                  className="p-4 sm:p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-1.5"
                >
                  <p className="font-semibold text-[#002147]">{card.title}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{card.description}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 6. CÓMO LLEGAR, TRANSPORTE Y APARCAMIENTO */}
      {directionsSection && (
        <section
          aria-labelledby={directionsHeadingId}
          className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80 space-y-6"
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1] inline-flex items-center gap-1.5 mb-1">
              <Navigation className="w-4 h-4" aria-hidden="true" />
              <span>{directionsSection.eyebrow}</span>
            </p>
            <h2
              id={directionsHeadingId}
              className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]"
            >
              {directionsSection.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
              {directionsSection.intro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {directionsSection.cards.map((card, idx) => (
              <div
                key={idx}
                className="p-5 rounded-2xl bg-[#FAF9F6] border border-slate-200/80 space-y-3"
              >
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-white border border-slate-200/80 text-[#0C65A1] flex items-center justify-center shrink-0">
                    {renderSheetIcon(card.icon, 'w-4 h-4')}
                  </div>
                  <h3 className="text-sm font-semibold text-[#002147]">{card.title}</h3>
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">{card.paragraph1}</p>
                {card.badges && card.badges.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {card.badges.map((line) => (
                      <span
                        key={line}
                        className="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-white border border-slate-300 text-[#002147]"
                      >
                        {line}
                      </span>
                    ))}
                  </div>
                )}
                {card.paragraph2 && (
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {card.paragraph2}
                    {card.link && (
                      <>
                        {' '}
                        <a
                          href={card.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#0C65A1] underline hover:text-[#002147]"
                        >
                          {card.link.label}
                        </a>
                        .
                      </>
                    )}
                  </p>
                )}
              </div>
            ))}
          </div>

          <div className="p-5 rounded-2xl bg-[#F4F9FE] border border-slate-200/80 text-[#002147] flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-semibold text-[#002147]">
                {directionsSection.gpsTitle}
              </h3>
              <p className="text-xs text-slate-600 tabular-nums">{directionsSection.gpsSubtitle}</p>
            </div>
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[44px] bg-[#0C65A1] hover:bg-[#002147] text-white text-xs sm:text-sm font-semibold py-2.5 px-5 rounded-full transition-colors"
            >
              <Navigation className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Abrir en Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </section>
      )}

      {/* 7. PREGUNTAS FRECUENTES (FAQ EDITORIAL DE UNA COLUMNA) */}
      {faqSection.items.length > 0 && (
        <section
          aria-labelledby={faqHeadingId}
          className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200/80"
        >
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.06em] text-[#0C65A1] inline-flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                <span>Respuestas claras</span>
              </p>
              <h2
                id={faqHeadingId}
                className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147]"
              >
                {faqSection.title}
              </h2>
              {faqSection.subtitle && (
                <p className="text-xs sm:text-sm text-slate-600">{faqSection.subtitle}</p>
              )}
            </div>

            <div className="divide-y divide-slate-200/80 pt-2">
              {faqSection.items.map((item, index) => (
                <details key={index} className="group py-3 sm:py-4">
                  <summary className="w-full min-h-[44px] py-2 flex items-center justify-between text-left gap-4 font-semibold text-sm text-[#002147] hover:text-[#0C65A1] transition-colors cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="flex items-start gap-2.5">
                      <span className="text-[#0C65A1] font-semibold tabular-nums">
                        {index + 1}.
                      </span>
                      <span>{item.question}</span>
                    </span>
                    <ChevronDown
                      className="w-4 h-4 text-slate-500 group-open:rotate-180 group-open:text-[#0C65A1] transition-transform shrink-0"
                      aria-hidden="true"
                    />
                  </summary>
                  <div className="mt-2 pl-6 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    <p>{item.answer}</p>
                  </div>
                </details>
              ))}
            </div>

            {faqSection.bottomCrossLink && (
              <div className="mt-4 pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  <strong>{faqSection.bottomCrossLink.leadBold}</strong>{' '}
                  {faqSection.bottomCrossLink.text}
                </p>
                <a
                  href={faqSection.bottomCrossLink.href}
                  onClick={(e) => handleInternalLink(faqSection.bottomCrossLink!.href, e, true)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0C65A1] hover:underline whitespace-nowrap shrink-0"
                >
                  <span>{faqSection.bottomCrossLink.label}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 8. CIERRE DE CONFIANZA CON OSITO MIMOS Y CONTACTO DIRECTO */}
      <section
        aria-labelledby={closingHeadingId}
        className="p-6 sm:p-8 rounded-2xl bg-[#F4F9FE] border border-slate-200/80 text-[#002147]"
      >
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-8 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5">
            <img
              src={closingSection.ositoSrc}
              alt=""
              aria-hidden="true"
              width={112}
              height={112}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 object-contain mix-blend-multiply"
            />
            <div className="space-y-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0C65A1]">
                <Heart className="w-3.5 h-3.5 text-[#0C65A1]" aria-hidden="true" />
                <span>{closingSection.eyebrow}</span>
              </p>
              <h2
                id={closingHeadingId}
                className="font-editorial-display text-xl sm:text-2xl font-medium text-[#002147] leading-snug"
              >
                {closingSection.title}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                {closingSection.description}
              </p>
            </div>
          </div>

          <div className="md:col-span-4 flex flex-col gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick(shareUrlPath, ctaClosingZone, trackOptions)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-xs sm:text-sm py-3 px-5 rounded-full transition-colors text-center"
            >
              <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{closingSection.whatsappLabel}</span>
            </a>
            <a
              href={normalizedPhoneHref}
              onClick={() => trackPhoneClick(shareUrlPath, ctaClosingZone, trackOptions)}
              className="inline-flex items-center justify-center gap-2 min-h-[48px] bg-white hover:bg-[#002147] text-[#002147] hover:text-white font-semibold text-xs sm:text-sm py-2.5 px-5 rounded-full border border-[#002147] transition-colors group tabular-nums text-center"
            >
              <Phone
                className="w-4 h-4 text-[#0C65A1] group-hover:text-white transition-colors shrink-0"
                aria-hidden="true"
              />
              <span>Llamar al {phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
