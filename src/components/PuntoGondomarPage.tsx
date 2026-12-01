import React from 'react';
import { EstablishmentPageShell } from './EstablishmentPageShell';
import { PuntoGondomarFicha } from './PuntoGondomarFicha';

interface PuntoGondomarPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const PuntoGondomarPage: React.FC<PuntoGondomarPageProps> = ({ onNavigate }) => {
  return (
    <EstablishmentPageShell
      breadcrumbCurrent="Puntadas No Aire (Gondomar)"
      onNavigate={onNavigate}
    >
      <PuntoGondomarFicha onNavigate={onNavigate} isModal={false} />
    </EstablishmentPageShell>
  );
};
