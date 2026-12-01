import React from 'react';
import { ArrowLeft } from 'lucide-react';

interface EstablishmentPageShellProps {
  breadcrumbCurrent: string;
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  children: React.ReactNode;
}

export const EstablishmentPageShell: React.FC<EstablishmentPageShellProps> = ({
  breadcrumbCurrent,
  onNavigate,
  children,
}) => {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="focus:outline-hidden py-7 sm:py-10 lg:py-12 bg-[#FAF9F6] flex-1"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-6 sm:mb-8">
          <nav
            aria-label="Migas de pan"
            className="text-xs sm:text-sm text-slate-600"
          >
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <li>
                <a
                  href="/"
                  onClick={(e) => onNavigate('/', e)}
                  className="inline-flex items-center min-h-[44px] hover:text-[#0C65A1] font-medium transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li aria-hidden="true" className="text-slate-400">
                /
              </li>
              <li>
                <a
                  href="/puntos-mimos"
                  onClick={(e) => onNavigate('/puntos-mimos', e)}
                  className="inline-flex items-center min-h-[44px] hover:text-[#0C65A1] font-medium transition-colors"
                >
                  Tiendas y Puntos Mimos
                </a>
              </li>
              <li aria-hidden="true" className="text-slate-400">
                /
              </li>
              <li aria-current="page" className="text-[#002147] font-semibold">
                {breadcrumbCurrent}
              </li>
            </ol>
          </nav>

          <a
            href="/puntos-mimos"
            onClick={(e) => onNavigate('/puntos-mimos', e)}
            className="inline-flex items-center gap-2 min-h-[44px] px-4 py-2 rounded-full bg-white border border-slate-300 hover:border-[#002147] hover:bg-[#002147] text-[#002147] hover:text-white text-xs sm:text-sm font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Volver a tiendas y puntos</span>
          </a>
        </div>

        {children}
      </div>
    </main>
  );
};
