import React from 'react';
import { EstablishmentPageShell } from './EstablishmentPageShell';
import { TiendaVenezuelaFicha } from './TiendaVenezuelaFicha';

interface TiendaVenezuelaPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const TiendaVenezuelaPage: React.FC<TiendaVenezuelaPageProps> = ({ onNavigate }) => {
  return (
    <EstablishmentPageShell
      breadcrumbCurrent="Mimos Venezuela"
      onNavigate={onNavigate}
    >
      <TiendaVenezuelaFicha onNavigate={onNavigate} isModal={false} />
    </EstablishmentPageShell>
  );
};
