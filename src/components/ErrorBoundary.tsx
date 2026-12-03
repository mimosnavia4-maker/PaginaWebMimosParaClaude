import React, { Component, ErrorInfo, ReactNode } from 'react';
import { RefreshCw, Home, Phone, MessageCircle, AlertCircle } from 'lucide-react';
import { CONTACT_INFO } from '../data/mimosData';

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    if (import.meta.env.DEV) {
      console.warn('ErrorBoundary capturó un error de renderizado:', error, errorInfo);
    }
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    if (typeof window !== 'undefined') {
      window.location.href = '/';
    }
  };

  private handleReload = () => {
    if (typeof window !== 'undefined') {
      window.location.reload();
    }
  };

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-[#FAF9F6] text-slate-900 flex flex-col justify-center items-center p-4 sm:p-6">
          <div className="w-full max-w-lg bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-[#FFF8F5] border border-[#9E440E]/15 text-[#9E440E] flex items-center justify-center">
              <AlertCircle className="w-8 h-8" aria-hidden="true" />
            </div>

            <h1 className="font-editorial-display text-2xl sm:text-3xl font-medium text-[#002147] tracking-[-0.02em] mb-2">
              Disculpa, ha ocurrido un imprevisto
            </h1>
            <p className="text-sm text-slate-600 mb-6 leading-[1.65]">
              No te preocupes: tus datos no se han perdido. Puedes recargar la página o volver a la portada de Tintorería Mimos.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
              <button
                type="button"
                onClick={this.handleReload}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-[#0C65A1] hover:bg-[#094F80] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" aria-hidden="true" />
                <span>Recargar página</span>
              </button>
              <button
                type="button"
                onClick={this.handleReset}
                className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-white border border-slate-300 hover:border-[#002147] text-[#002147] text-sm font-medium transition-colors cursor-pointer"
              >
                <Home className="w-4 h-4" aria-hidden="true" />
                <span>Ir al inicio</span>
              </button>
            </div>

            <div className="pt-6 border-t border-slate-200/80 text-xs text-slate-600">
              <p className="font-semibold text-[#002147] mb-2">¿Necesitas ayuda directa?</p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[#0C65A1] font-semibold hover:underline"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={CONTACT_INFO.whatsappBaseHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[44px] text-[#13733B] font-semibold hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>WhatsApp: {CONTACT_INFO.whatsappNumber}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
