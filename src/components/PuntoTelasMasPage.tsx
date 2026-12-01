import React from 'react';
import { EstablishmentPageShell } from './EstablishmentPageShell';
import { PuntoTelasMasFicha } from './PuntoTelasMasFicha';

interface PuntoTelasMasPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const PuntoTelasMasPage: React.FC<PuntoTelasMasPageProps> = ({ onNavigate }) => {
  return (
    <EstablishmentPageShell
      breadcrumbCurrent="Telas y Más (O Porriño)"
      onNavigate={onNavigate}
    >
      <PuntoTelasMasFicha onNavigate={onNavigate} isModal={false} />
    </EstablishmentPageShell>
  );
};
