import React from 'react';
import { EstablishmentPageShell } from './EstablishmentPageShell';
import { TiendaNaviaFicha } from './TiendaNaviaFicha';

interface TiendaNaviaPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const TiendaNaviaPage: React.FC<TiendaNaviaPageProps> = ({ onNavigate }) => {
  return (
    <EstablishmentPageShell
      breadcrumbCurrent="Tintorería Mimos Navia (Central)"
      onNavigate={onNavigate}
    >
      <TiendaNaviaFicha onNavigate={onNavigate} isModal={false} />
    </EstablishmentPageShell>
  );
};
