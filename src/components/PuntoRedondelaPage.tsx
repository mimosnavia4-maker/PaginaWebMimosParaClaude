import React from 'react';
import { EstablishmentPageShell } from './EstablishmentPageShell';
import { PuntoRedondelaFicha } from './PuntoRedondelaFicha';

interface PuntoRedondelaPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const PuntoRedondelaPage: React.FC<PuntoRedondelaPageProps> = ({ onNavigate }) => {
  return (
    <EstablishmentPageShell
      breadcrumbCurrent="Mimos Redondela"
      onNavigate={onNavigate}
    >
      <PuntoRedondelaFicha onNavigate={onNavigate} isModal={false} />
    </EstablishmentPageShell>
  );
};
