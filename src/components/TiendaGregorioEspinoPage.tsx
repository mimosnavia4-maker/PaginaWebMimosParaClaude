import React from 'react';
import { EstablishmentPageShell } from './EstablishmentPageShell';
import { TiendaGregorioEspinoFicha } from './TiendaGregorioEspinoFicha';

interface TiendaGregorioEspinoPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const TiendaGregorioEspinoPage: React.FC<TiendaGregorioEspinoPageProps> = ({
  onNavigate,
}) => {
  return (
    <EstablishmentPageShell
      breadcrumbCurrent="Mimos Gregorio Espino"
      onNavigate={onNavigate}
    >
      <TiendaGregorioEspinoFicha onNavigate={onNavigate} isModal={false} />
    </EstablishmentPageShell>
  );
};
