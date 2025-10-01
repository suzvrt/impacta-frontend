import React, { createContext, useContext } from 'react';
import { Toast } from './Toast';
import { useToast } from '../../hooks/useToast';
import { Portal } from '../common/Portal';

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
      
      {/* Toast Container with Portal - z-index higher than modals */}
      {toasts.length > 0 && (
        <Portal>
          <div 
            className="fixed top-4 right-4 z-[99999] pointer-events-none"
            style={{ maxWidth: '420px' }}
          >
            <div className="flex flex-col gap-3">
              {toasts.map((toast) => (
                <Toast key={toast.id} {...toast} />
              ))}
            </div>
          </div>
        </Portal>
      )}
    </ToastContext.Provider>
  );
};
