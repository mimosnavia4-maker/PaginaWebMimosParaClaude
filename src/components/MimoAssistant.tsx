import React, { useState, useEffect, useRef } from 'react';
import { X, Send, MessageCircle, ChevronLeft, ChevronRight } from 'lucide-react';
import {
  MIMO_FAQ_TOPICS,
  IMAGES,
  CONTACT_INFO,
  buildMimoWhatsAppUrl,
} from '../data/mimosData';
import { trackWhatsAppClick } from '../utils/analytics';

interface MimoAssistantProps {
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  cookieBannerOpen: boolean;
  onAcceptCookies: () => void;
  onRejectCookies: () => void;
  onNavigate?: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  whatsappUrl?: string;
  whatsappCtaLabel?: string;
  routeHref?: string;
  routeLabel?: string;
}

function getTopicById(id: string) {
  return MIMO_FAQ_TOPICS.find((t) => t.id === id) ?? MIMO_FAQ_TOPICS[0];
}

function getLocalFaqReply(query: string): {
  text: string;
  whatsappUrl: string;
  whatsappCtaLabel: string;
  routeHref?: string;
  routeLabel?: string;
} {
  const q = query.toLowerCase();
  if (/incendio|humo|holl[ií]n|inundaci[oó]n|fuga de agua|moho|siniestro|aseguradora|perito/.test(q)) {
    const topic = getTopicById('siniestros');
    return {
      text: topic.respuesta,
      whatsappUrl: buildMimoWhatsAppUrl(
        `Hola, Mimo. Necesito consultar recuperación textil tras un siniestro (incendio, humo o inundación): ${query.trim()}`
      ),
      whatsappCtaLabel: topic.whatsappCtaLabel,
      routeHref: '/limpieza-incendios-siniestros-vigo',
      routeLabel: 'Abrir guía de siniestros y plantilla Art. 38',
    };
  }
  if (/sof[aá]|tapicer|sill[oó]n|butaca|chaiselongue|cabecero|colch[oó]n|aquaclean/.test(q)) {
    const topic = getTopicById('sofas');
    return {
      text: topic.respuesta,
      whatsappUrl: buildMimoWhatsAppUrl(
        `Hola, Mimo. Quiero consultar limpieza de sofá/tapicería: ${query.trim()}`
      ),
      whatsappCtaLabel: topic.whatsappCtaLabel,
    };
  }
  if (/costura|arregl|compostur|bajo|bastill|cremallera|bot[oó]n|zurcid|estrech|ensanch|bordad|confecci[oó]n|fleco|ribete/.test(q)) {
    if (/alfombra|fleco|ribete/.test(q)) {
      return {
        text: `En Tintorería Mimos gestionamos la limpieza profunda de alfombras y la reparación y restauración de flecos, ribetes y bordes mediante especialista. Envía a Mimo las medidas aproximadas (largo × ancho) y fotos del estado por WhatsApp.`,
        whatsappUrl: buildMimoWhatsAppUrl(
          `Hola, Mimo. Quiero consultar sobre alfombra (limpieza o arreglo de flecos/bordes): ${query.trim()}`
        ),
        whatsappCtaLabel: 'Valorar alfombra por WhatsApp',
      };
    }
    const topic = getTopicById('costura');
    return {
      text: topic.respuesta,
      whatsappUrl: topic.whatsappUrl,
      whatsappCtaLabel: topic.whatsappCtaLabel,
    };
  }
  if (/precio|cuesta|cu[aá]nto|tarifa|camisa|traje|vestido|edred[oó]n|alfombra|cortina|estor|piel|ante|nobuk|wet cleaning|seco/.test(q)) {
    const topic = getTopicById('precios');
    return {
      text: topic.respuesta,
      whatsappUrl: buildMimoWhatsAppUrl(
        `Hola, Mimo. Quiero consultar el precio de: ${query.trim()}`
      ),
      whatsappCtaLabel: 'Consultar precio en WhatsApp de Mimo',
    };
  }
  if (/horari|abiert|abr[ií]s|cerr|s[aá]bad|venezuela|espino|navia|teixugueiras/.test(q)) {
    const topic = getTopicById('horarios-tiendas');
    return {
      text: topic.respuesta,
      whatsappUrl: topic.whatsappUrl,
      whatsappCtaLabel: topic.whatsappCtaLabel,
    };
  }
  if (/punto|colaborador|redondela|gondomar|ponteareas|porri[ñn]o|moa[ñn]a|nigr[aá]n|cangas|arregla2|puntadas|telas/.test(q)) {
    const topic = getTopicById('puntos');
    return {
      text: topic.respuesta,
      whatsappUrl: topic.whatsappUrl,
      whatsappCtaLabel: topic.whatsappCtaLabel,
    };
  }
  if (/limpi.*(casa|piso|vivienda|hogar)|asistenta|limpieza dom[eé]stica/.test(q)) {
    return {
      text: 'Realizamos limpieza de casas y pisos particulares en Vigo (mantenimiento periódico y puesta a punto) con personal propio en Régimen General, Seguro RC y PRL. Puedes combinarlo con sofás, cortinas o colada. Consulta disponibilidad con Mimo por WhatsApp o revisa los detalles de la sección.',
      whatsappUrl: buildMimoWhatsAppUrl(
        `Hola, Mimo. Quiero consultar disponibilidad para limpieza de vivienda particular en Vigo: ${query.trim()}`
      ),
      whatsappCtaLabel: 'Consultar limpieza de hogar por WhatsApp',
      routeHref: '/limpieza-casas-vigo',
      routeLabel: 'Ver limpieza de casas en Vigo',
    };
  }
  if (/recog|domicilio|casa|reparto|wash|m[ií]nim/.test(q)) {
    const topic = getTopicById('domicilio');
    return {
      text: topic.respuesta,
      whatsappUrl: topic.whatsappUrl,
      whatsappCtaLabel: topic.whatsappCtaLabel,
    };
  }
  if (/apartamento|empresa|tur[ií]stic|hotel|limpieza|oficina|comunidad|uniform|presupuesto/.test(q)) {
    const topic = getTopicById('apartamentos-empresas');
    return {
      text: topic.respuesta,
      whatsappUrl: topic.whatsappUrl,
      whatsappCtaLabel: topic.whatsappCtaLabel,
    };
  }
  return {
    text: `Para darte el precio exacto o resolver tu consulta al instante, pulsa el botón inferior para abrir el WhatsApp de Mimo (${CONTACT_INFO.whatsappNumber}) con tu pregunta ya escrita.`,
    whatsappUrl: buildMimoWhatsAppUrl(`Hola, Mimo. Quiero consultar: ${query.trim()}`),
    whatsappCtaLabel: 'Enviar consulta a Mimo por WhatsApp',
  };
}

export const MimoAssistant: React.FC<MimoAssistantProps> = ({
  isOpen,
  onOpenChange,
  cookieBannerOpen,
  onAcceptCookies,
  onRejectCookies,
  onNavigate,
}) => {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = typeof isOpen === 'boolean' ? isOpen : internalOpen;
  const setOpen = (next: boolean) => {
    if (onOpenChange) {
      onOpenChange(next);
    } else {
      setInternalOpen(next);
    }
  };
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      sender: 'bot',
      text: '¡Hola! Soy Mimo, el asistente interactivo de ayuda de Tintorería Mimos Navia. Selecciona un tema o haz tu consulta para informarte sobre horarios, tiendas, puntos colaboradores o abrir WhatsApp para consultar tus prendas.',
      whatsappUrl: CONTACT_INFO.whatsappGeneralHref,
      whatsappCtaLabel: 'Hablar con Mimo en WhatsApp',
    },
  ]);

  const scrollRef = useRef<HTMLDivElement>(null);
  const faqStripRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const triggerButtonRef = useRef<HTMLButtonElement>(null);
  const localMobileTriggerRef = useRef<HTMLButtonElement>(null);
  const dialogPanelRef = useRef<HTMLDivElement>(null);
  const cookieBannerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 50);
      wasOpenRef.current = true;
      return () => window.clearTimeout(timer);
    } else if (wasOpenRef.current) {
      // Devolver foco al disparador visible (píldora en escritorio o bolita flotante en móvil)
      const timer = window.setTimeout(() => {
        const desktopTrigger = triggerButtonRef.current;
        const localMobile = localMobileTriggerRef.current;
        if (desktopTrigger && desktopTrigger.offsetParent !== null) {
          desktopTrigger.focus();
        } else if (localMobile && localMobile.offsetParent !== null) {
          localMobile.focus();
        }
      }, 50);
      wasOpenRef.current = false;
      return () => window.clearTimeout(timer);
    }
    wasOpenRef.current = false;
  }, [open]);

  useEffect(() => {
    if (open && scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (onOpenChange) {
          onOpenChange(false);
        } else {
          setInternalOpen(false);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  // Trampa de foco (Tab / Shift+Tab) confinada al asistente Mimo mientras permanezca abierto
  useEffect(() => {
    if (!open) return;

    const handleTabKey = (e: KeyboardEvent) => {
      if (e.key !== 'Tab' || !dialogPanelRef.current) return;

      const focusables = dialogPanelRef.current.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (focusables.length === 0) {
        e.preventDefault();
        dialogPanelRef.current.focus();
        return;
      }

      const firstEl = focusables[0];
      const lastEl = focusables[focusables.length - 1];
      const activeEl = document.activeElement;

      if (!dialogPanelRef.current.contains(activeEl)) {
        e.preventDefault();
        firstEl.focus();
        return;
      }

      if (e.shiftKey) {
        if (activeEl === firstEl) {
          e.preventDefault();
          lastEl.focus();
        }
      } else {
        if (activeEl === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };

    window.addEventListener('keydown', handleTabKey);
    return () => window.removeEventListener('keydown', handleTabKey);
  }, [open]);

  const handleTopicClick = (topic: (typeof MIMO_FAQ_TOPICS)[number]) => {
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-u`, sender: 'user', text: topic.label },
      {
        id: `${Date.now()}-b`,
        sender: 'bot',
        text: topic.respuesta,
        whatsappUrl: topic.whatsappUrl,
        whatsappCtaLabel: topic.whatsappCtaLabel,
        routeHref: topic.id === 'siniestros' ? '/limpieza-incendios-siniestros-vigo' : undefined,
        routeLabel:
          topic.id === 'siniestros' ? 'Abrir guía de siniestros y plantilla Art. 38' : undefined,
      },
    ]);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    setInput('');
    const reply = getLocalFaqReply(trimmed);
    setMessages((prev) => [
      ...prev,
      { id: `${Date.now()}-u`, sender: 'user', text: trimmed },
      {
        id: `${Date.now()}-b`,
        sender: 'bot',
        text: reply.text,
        whatsappUrl: reply.whatsappUrl,
        whatsappCtaLabel: reply.whatsappCtaLabel,
        routeHref: reply.routeHref,
        routeLabel: reply.routeLabel,
      },
    ]);
  };

  return (
    <>
      {/* Cookie Consent Notice */}
      {cookieBannerOpen && (
        <div
          ref={cookieBannerRef}
          role="dialog"
          aria-modal="false"
          aria-labelledby="cookie-preferences-title"
          tabIndex={-1}
          className="fixed left-4 right-4 md:left-auto md:right-4 bottom-24 md:bottom-5 z-50 max-w-md rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl text-sm focus:outline-hidden"
        >
          <p id="cookie-preferences-title" className="font-editorial-display text-base font-medium text-[#002147] mb-1">
            Preferencias de cookies
          </p>
          <p className="text-xs text-slate-600 leading-relaxed mb-4">
            Utilizamos almacenamiento técnico en tu navegador para recordar tu elección. Solo si pulsas «Aceptar» activaremos Google Analytics 4 para medir de forma agregada las visitas y el uso de los botones de contacto, y habilitaremos la carga automática del mapa interactivo de Google Maps. Puedes consultar los detalles en nuestra{' '}
            <a
              href="/cookies"
              onClick={(e) => {
                if (onNavigate) {
                  onNavigate('/cookies', e);
                }
              }}
              className="underline font-semibold text-[#0C65A1] hover:text-[#002147] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0C65A1] rounded-xl"
            >
              Política de cookies
            </a>
            .
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={onAcceptCookies}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-[#0C65A1] hover:bg-[#002147] text-white text-xs font-semibold cursor-pointer text-center transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0C65A1]"
            >
              Aceptar
            </button>
            <button
              type="button"
              onClick={onRejectCookies}
              className="w-full min-h-[44px] px-4 py-2.5 rounded-full border border-slate-300 hover:border-[#002147] bg-white text-[#002147] text-xs font-semibold cursor-pointer text-center transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0C65A1]"
            >
              Rechazar
            </button>
          </div>
        </div>
      )}

      {/* Floating Assistant Trigger: escritorio con etiqueta corta + bolita azul flotante compacta en móvil */}
      {!open && !cookieBannerOpen && (
        <>
          <button
            ref={triggerButtonRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            className="hidden md:inline-flex fixed right-4 bottom-5 z-40 items-center gap-2.5 font-semibold text-sm px-4 py-2.5 rounded-full shadow-lg border bg-white hover:bg-[#EDF5FD] text-[#002147] border-slate-200 transition-colors cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0C65A1]"
          >
            <img
              src={IMAGES.logoMimos}
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              className="w-7 h-7 rounded-full bg-[#EDF5FD] p-0.5 shrink-0"
            />
            <span>Asistente Mimo · Dudas</span>
          </button>

          <button
            ref={localMobileTriggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={open}
            aria-label="Abrir asistente Mimo"
            className="md:hidden fixed right-3 bottom-[74px] z-40 inline-flex flex-col items-center cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0C65A1] rounded-full"
          >
            <span className="w-12 h-12 rounded-full bg-[#0C65A1] p-1 border-2 border-white shadow-[0_6px_20px_-4px_rgba(0,33,71,0.32)] flex items-center justify-center">
              <img
                src={IMAGES.logoMimos}
                alt=""
                aria-hidden="true"
                width={44}
                height={44}
                className="w-full h-full rounded-full bg-white object-contain"
              />
            </span>
            <span className="-mt-2 px-2 py-0.5 rounded-full bg-[#002147] text-white text-[10px] font-semibold leading-none shadow-xs">
              Mimo
            </span>
          </button>
        </>
      )}

      {/* Assistant Dialog Panel */}
      {open && (
        <div
          ref={dialogPanelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Mimo, asistente de Tintorería Mimos"
          className="fixed right-4 bottom-20 md:bottom-5 z-50 w-[min(360px,calc(100vw-2rem))] h-[min(510px,calc(100dvh-7rem))] rounded-2xl border border-slate-200 bg-white shadow-2xl flex flex-col overflow-hidden focus:outline-hidden"
        >
          <div className="px-4 py-3 flex items-center justify-between bg-[#F4F9FE] text-[#002147] border-b border-slate-200">
            <div className="flex items-center gap-2.5">
              <img
                src={IMAGES.logoMimos}
                alt=""
                aria-hidden="true"
                width={28}
                height={28}
                className="w-7 h-7 rounded-full bg-white border border-slate-200 p-0.5"
              />
              <div>
                <p className="font-editorial-display text-sm font-medium leading-tight text-[#002147]">
                  Mimo · Asistente de Tintorería Mimos
                </p>
                <p className="text-[11px] text-[#0C65A1] font-semibold">
                  WhatsApp oficial: {CONTACT_INFO.whatsappNumber}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Cerrar asistente"
              className="p-2 min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl cursor-pointer hover:bg-[#EDF5FD] text-[#002147] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0C65A1]"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={scrollRef}
            aria-live="polite"
            className="flex-1 overflow-y-auto p-3.5 space-y-2.5 text-xs sm:text-sm"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 whitespace-pre-wrap leading-relaxed ${
                  m.sender === 'bot'
                    ? 'bg-[#F4F9FE] text-[#002147] border border-slate-200 self-start'
                    : 'bg-[#0C65A1] text-white ml-auto'
                }`}
              >
                <p>{m.text}</p>
                {m.routeHref && (
                  <a
                    href={m.routeHref}
                    onClick={(e) => {
                      if (onNavigate) {
                        onNavigate(m.routeHref!, e);
                        setOpen(false);
                      }
                    }}
                    className="mt-2 inline-flex items-center gap-1.5 min-h-[44px] bg-[#0C65A1] hover:bg-[#002147] text-white font-semibold text-xs px-3.5 py-2 rounded-full transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0C65A1] mr-2"
                  >
                    <span>{m.routeLabel || 'Ver página del servicio →'}</span>
                  </a>
                )}
                {m.whatsappUrl && (
                  <a
                    href={m.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackWhatsAppClick(
                        typeof window !== 'undefined' ? window.location.pathname : '/',
                        'mimo_assistant'
                      )
                    }
                    className="mt-2.5 inline-flex items-center gap-1.5 min-h-[44px] bg-[#13733B] hover:bg-[#0F5C2F] text-white font-semibold text-xs px-3.5 py-2 rounded-full transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#13733B]"
                  >
                    <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{m.whatsappCtaLabel || 'Abrir WhatsApp de Mimo'}</span>
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Quick FAQ Buttons (horizontal scroll strip + compact desktop scroll controls) */}
          <div
            role="region"
            aria-label="Consultas rápidas"
            className="flex items-center gap-1 px-2 py-2 border-t border-slate-100 bg-white"
          >
            <button
              type="button"
              onClick={() => faqStripRef.current?.scrollBy({ left: -170, behavior: 'smooth' })}
              aria-label="Ver consultas rápidas anteriores"
              className="hidden md:inline-flex items-center justify-center min-h-[44px] w-8 shrink-0 rounded-xl border border-slate-200 bg-[#FAF9F6] hover:border-[#0C65A1] hover:bg-[#EDF5FD] text-[#002147] cursor-pointer transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0C65A1]"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <div
              ref={faqStripRef}
              className="flex-1 min-w-0 px-1 flex items-center gap-1.5 overflow-x-auto no-scrollbar snap-x"
            >
              {MIMO_FAQ_TOPICS.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => handleTopicClick(t)}
                  className="snap-start shrink-0 whitespace-nowrap min-h-[44px] px-3 py-1.5 rounded-xl border border-slate-300 bg-[#FAF9F6] hover:border-[#0C65A1] hover:bg-[#EDF5FD] text-xs font-semibold text-[#002147] cursor-pointer transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0C65A1]"
                >
                  {t.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => faqStripRef.current?.scrollBy({ left: 170, behavior: 'smooth' })}
              aria-label="Ver más consultas rápidas"
              className="hidden md:inline-flex items-center justify-center min-h-[44px] w-8 shrink-0 rounded-xl border border-slate-200 bg-[#FAF9F6] hover:border-[#0C65A1] hover:bg-[#EDF5FD] text-[#002147] cursor-pointer transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0C65A1]"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <form
            onSubmit={handleSend}
            className="p-2.5 border-t border-slate-200 flex items-center gap-2 bg-[#F4F9FE]"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta por tu prenda, horario o punto..."
              aria-label="Escribe tu consulta"
              className="flex-1 min-h-[44px] px-3 py-2 rounded-xl border border-slate-300 bg-white text-base lg:text-xs text-slate-900 placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-[#0C65A1] focus:border-[#0C65A1]"
            />
            <button
              type="submit"
              aria-label="Enviar pregunta"
              className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center p-2.5 rounded-xl bg-[#0C65A1] hover:bg-[#002147] text-white cursor-pointer transition-colors focus:outline-hidden focus-visible:ring-2 focus-visible:ring-[#0C65A1]"
            >
              <Send className="w-4 h-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </>
  );
};
