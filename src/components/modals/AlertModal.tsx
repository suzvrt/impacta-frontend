import React from 'react';
import { Portal } from '../common';
import { Button } from '../ui';
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  XCircleIcon, 
  InformationCircleIcon 
} from '@heroicons/react/24/solid';

// Alert modal types
export type AlertType = 'success' | 'warning' | 'error' | 'info' | 'confirm';

// Alert modal configuration
export interface AlertAction {
  label: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'danger' | 'success';
  autoClose?: boolean; // Whether clicking this action should auto-close the modal
}

interface AlertModalProps {
  isOpen: boolean;
  type: AlertType;
  title: string;
  message: string;
  onClose: () => void;
  actions?: AlertAction[];
  showCloseButton?: boolean;
  closeOnBackdropClick?: boolean;
  icon?: React.ReactNode; // Custom icon (optional)
}

// Default icons for each alert type
const getDefaultIcon = (type: AlertType): React.ReactNode => {
  const iconClass = "w-6 h-6 flex-shrink-0";
  
  switch (type) {
    case 'success':
      return <CheckCircleIcon className={`${iconClass} text-green-600`} />;
    case 'warning':
      return <ExclamationTriangleIcon className={`${iconClass} text-amber-600`} />;
    case 'error':
      return <XCircleIcon className={`${iconClass} text-red-600`} />;
    case 'info':
    case 'confirm':
      return <InformationCircleIcon className={`${iconClass} text-blue-600`} />;
    default:
      return null;
  }
};

// Get the header colors based on alert type
const getHeaderStyles = (type: AlertType): string => {
  switch (type) {
    case 'success':
      return 'border-green-200 bg-green-50';
    case 'warning':
      return 'border-amber-200 bg-amber-50';
    case 'error':
      return 'border-red-200 bg-red-50';
    case 'info':
      return 'border-blue-200 bg-blue-50';
    case 'confirm':
      return 'border-navy/20 bg-navy/5';
    default:
      return 'border-navy/20 bg-white';
  }
};

// Get title color based on alert type
const getTitleColor = (type: AlertType): string => {
  switch (type) {
    case 'success':
      return 'text-green-900';
    case 'warning':
      return 'text-amber-900';
    case 'error':
      return 'text-red-900';
    case 'info':
      return 'text-blue-900';
    case 'confirm':
      return 'text-navy';
    default:
      return 'text-navy';
  }
};

// Get default actions based on alert type
const getDefaultActions = (type: AlertType, onClose: () => void): AlertAction[] => {
  switch (type) {
    case 'confirm':
      return [
        {
          label: 'Cancelar',
          onClick: onClose,
          variant: 'secondary',
          autoClose: true
        },
        {
          label: 'Confirmar',
          onClick: () => {}, // This should be overridden by the user
          variant: 'primary',
          autoClose: true
        }
      ];
    case 'error':
      return [
        {
          label: 'Fechar',
          onClick: onClose,
          variant: 'danger',
          autoClose: true
        }
      ];
    case 'success':
      return [
        {
          label: 'OK',
          onClick: onClose,
          variant: 'success',
          autoClose: true
        }
      ];
    case 'warning':
      return [
        {
          label: 'Entendi',
          onClick: onClose,
          variant: 'secondary',
          autoClose: true
        }
      ];
    case 'info':
    default:
      return [
        {
          label: 'OK',
          onClick: onClose,
          variant: 'primary',
          autoClose: true
        }
      ];
  }
};

export const AlertModal: React.FC<AlertModalProps> = ({
  isOpen,
  type,
  title,
  message,
  onClose,
  actions,
  showCloseButton = true,
  closeOnBackdropClick = true,
  icon
}) => {
  if (!isOpen) return null;

  const modalActions = actions || getDefaultActions(type, onClose);
  const modalIcon = icon || getDefaultIcon(type);
  const headerStyles = getHeaderStyles(type);
  const titleColor = getTitleColor(type);

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget && closeOnBackdropClick) {
      onClose();
    }
  };

  const handleActionClick = (action: AlertAction) => {
    action.onClick();
    if (action.autoClose !== false) {
      onClose();
    }
  };

  return (
    <Portal>
      <div 
        className="fixed inset-0 z-[9999] overflow-y-auto bg-navy/50 backdrop-blur-sm"
        onClick={handleBackdropClick}
      >
        <div className="flex items-center justify-center min-h-screen p-4 sm:p-6">
          {/* Modal Content */}
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            {/* Header */}
            <div className={`border-b px-6 py-6 ${headerStyles}`}>
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  {modalIcon && (
                    <div className="mt-0.5">
                      {modalIcon}
                    </div>
                  )}
                  <div className="flex-1">
                    <h2 className={`text-xl font-bold ${titleColor} leading-tight`}>
                      {title}
                    </h2>
                  </div>
                </div>
                {showCloseButton && (
                  <button
                    onClick={onClose}
                    className="flex-shrink-0 p-2 text-gray-400 hover:text-gray-600 hover:bg-white/50 rounded-lg transition-colors ml-4"
                    aria-label="Fechar modal"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Content */}
            <div className="px-6 py-6">
              <p className="text-gray-700 leading-relaxed text-sm sm:text-base">
                {message}
              </p>
            </div>

            {/* Actions */}
            <div className="px-6 pb-6">
              <div className="flex flex-col sm:flex-row gap-3 sm:justify-end">
                {modalActions.map((action, index) => (
                  <Button
                    key={index}
                    onClick={() => handleActionClick(action)}
                    variant={action.variant || 'primary'}
                    className="w-full sm:w-auto flex-shrink-0"
                  >
                    {action.label}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Portal>
  );
};

// Hook for easier usage
export const useAlertModal = () => {
  const [modalState, setModalState] = React.useState<{
    isOpen: boolean;
    type: AlertType;
    title: string;
    message: string;
    actions?: AlertAction[];
    showCloseButton?: boolean;
    closeOnBackdropClick?: boolean;
    icon?: React.ReactNode;
  }>({
    isOpen: false,
    type: 'info',
    title: '',
    message: ''
  });

  const showAlert = React.useCallback((config: Omit<typeof modalState, 'isOpen'>) => {
    setModalState({
      ...config,
      isOpen: true
    });
  }, []);

  const hideAlert = React.useCallback(() => {
    setModalState(prev => ({ ...prev, isOpen: false }));
  }, []);

  // Convenience methods
  const showSuccess = React.useCallback((title: string, message: string, actions?: AlertAction[]) => {
    showAlert({ type: 'success', title, message, actions });
  }, [showAlert]);

  const showError = React.useCallback((title: string, message: string, actions?: AlertAction[]) => {
    showAlert({ type: 'error', title, message, actions });
  }, [showAlert]);

  const showWarning = React.useCallback((title: string, message: string, actions?: AlertAction[]) => {
    showAlert({ type: 'warning', title, message, actions });
  }, [showAlert]);

  const showInfo = React.useCallback((title: string, message: string, actions?: AlertAction[]) => {
    showAlert({ type: 'info', title, message, actions });
  }, [showAlert]);

  const showConfirm = React.useCallback((
    title: string, 
    message: string, 
    onConfirm: () => void,
    confirmLabel = 'Confirmar',
    cancelLabel = 'Cancelar'
  ) => {
    showAlert({
      type: 'confirm',
      title,
      message,
      actions: [
        {
          label: cancelLabel,
          onClick: () => {},
          variant: 'secondary',
          autoClose: true
        },
        {
          label: confirmLabel,
          onClick: onConfirm,
          variant: 'primary',
          autoClose: true
        }
      ]
    });
  }, [showAlert]);

  return {
    modalProps: {
      ...modalState,
      onClose: hideAlert
    },
    showAlert,
    hideAlert,
    showSuccess,
    showError,
    showWarning,
    showInfo,
    showConfirm
  };
}; 