import React from 'react';
import { EstablishmentPageShell } from './EstablishmentPageShell';
import { PuntoDPassoFicha } from './PuntoDPassoFicha';

interface PuntoDPassoPageProps {
  onNavigate: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
}

export const PuntoDPassoPage: React.FC<PuntoDPassoPageProps> = ({ onNavigate }) => {
  return (
    <EstablishmentPageShell
      breadcrumbCurrent="D'Passo (Vigo)"
      onNavigate={onNavigate}
    >
      <PuntoDPassoFicha onNavigate={onNavigate} isModal={false} />
    </EstablishmentPageShell>
  );
};
