import React from 'react';
import { designSystem } from '../../styles/components';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  className = '',
}) => {
  if (!isOpen) return null;

  return (
    <div className={designSystem.modal.overlay} onClick={onClose}>
      <div 
        className={`${designSystem.modal.content} ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className={designSystem.modal.header}>
          <h2 className={designSystem.modal.title}>
            {title}
          </h2>
          <button
            onClick={onClose}
            className={designSystem.modal.closeButton}
            aria-label="Fechar modal"
          >
            ✕
          </button>
        </div>
        <div className={designSystem.modal.body}>
          {children}
        </div>
      </div>
    </div>
  );
};
