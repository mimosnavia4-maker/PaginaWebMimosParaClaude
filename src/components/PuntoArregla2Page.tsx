import React from 'react';
import { EstablishmentPageShell } from './EstablishmentPageShell';
import { PuntoArregla2Ficha } from './PuntoArregla2Ficha';

interface PuntoArregla2PageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const PuntoArregla2Page: React.FC<PuntoArregla2PageProps> = ({ onNavigate }) => {
  return (
    <EstablishmentPageShell
      breadcrumbCurrent="Arregla2 (Ponteareas)"
      onNavigate={onNavigate}
    >
      <PuntoArregla2Ficha onNavigate={onNavigate} isModal={false} />
    </EstablishmentPageShell>
  );
};
