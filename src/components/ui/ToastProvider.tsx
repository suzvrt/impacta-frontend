import React, { createContext, useContext } from 'react';
import { Toast } from './Toast';
import { useToast } from '../../hooks/useToast';

interface ToastContextType {
  success: (title: string, message: string, duration?: number) => string;
  error: (title: string, message: string, duration?: number) => string;
  warning: (title: string, message: string, duration?: number) => string;
  info: (title: string, message: string, duration?: number) => string;
  reportSuccess: (filename?: string) => string;
  reportError: (error: string, isRetryable?: boolean) => string;
  reportGenerating: (estimatedTime?: string) => string;
  clearAllToasts: () => void;
}

const ToastContext = createContext<ToastContextType | null>(null);

export const useToastContext = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToastContext must be used within a ToastProvider');
  }
  return context;
};

interface ToastProviderProps {
  children: React.ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const {
    toasts,
    success,
    error,
    warning,
    info,
    reportSuccess,
    reportError,
    reportGenerating,
    clearAllToasts,
  } = useToast();

  return (
    <ToastContext.Provider value={{
      success,
      error,
      warning,
      info,
      reportSuccess,
      reportError,
      reportGenerating,
      clearAllToasts,
    }}>
      {children}
      
      {/* Render all active toasts */}
      {toasts.map((toast, index) => (
        <div
          key={toast.id}
          style={{
            position: 'fixed',
            top: `${16 + index * 80}px`, // Stack toasts vertically
            right: '16px',
            zIndex: 9999 + index,
          }}
        >
          <Toast {...toast} />
        </div>
      ))}
    </ToastContext.Provider>
  );
};
