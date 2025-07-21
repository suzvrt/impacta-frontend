import React from 'react';
import { AlertModal, type AlertAction } from './AlertModal';

interface SessionTimeoutModalProps {
  isOpen: boolean;
  timeLeft: number;
  onExtend: () => void;
  onLogout: () => void;
}

export const SessionTimeoutModal: React.FC<SessionTimeoutModalProps> = ({
  isOpen,
  timeLeft,
  onExtend,
  onLogout
}) => {
  const formatTime = (seconds: number): string => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const actions: AlertAction[] = [
    {
      label: 'Sair',
      onClick: onLogout,
      variant: 'secondary',
      autoClose: true
    },
    {
      label: 'Manter Conectado',
      onClick: onExtend,
      variant: 'primary',
      autoClose: true
    }
  ];

  return (
    <AlertModal
      isOpen={isOpen}
      onClose={onLogout}
      title="Sessão Expirando"
      type="warning"
      message={`Sua sessão expirará em: ${formatTime(timeLeft)}\n\nPara continuar usando o sistema, clique em "Manter Conectado". Caso contrário, você será desconectado automaticamente.`}
      showCloseButton={false}
      actions={actions}
    />
  );
}; 