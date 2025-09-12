import { useState, useCallback } from 'react';
import { ToastProps } from '../components/ui/Toast';

export interface ToastOptions {
  type: ToastProps['type'];
  title: string;
  message: string;
  duration?: number;
}

export const useToast = () => {
  const [toasts, setToasts] = useState<ToastProps[]>([]);

  const addToast = useCallback((options: ToastOptions) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    
    const newToast: ToastProps = {
      id,
      ...options,
      onClose: (toastId: string) => {
        setToasts(prev => prev.filter(t => t.id !== toastId));
      },
    };

    setToasts(prev => [...prev, newToast]);
    return id;
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  const clearAllToasts = useCallback(() => {
    setToasts([]);
  }, []);

  // Convenience methods
  const success = useCallback((title: string, message: string, duration?: number) => {
    return addToast({ type: 'success', title, message, duration });
  }, [addToast]);

  const error = useCallback((title: string, message: string, duration?: number) => {
    return addToast({ type: 'error', title, message, duration: duration || 8000 });
  }, [addToast]);

  const warning = useCallback((title: string, message: string, duration?: number) => {
    return addToast({ type: 'warning', title, message, duration });
  }, [addToast]);

  const info = useCallback((title: string, message: string, duration?: number) => {
    return addToast({ type: 'info', title, message, duration });
  }, [addToast]);

  // Report-specific convenience methods
  const reportSuccess = useCallback((filename?: string) => {
    return success(
      'Relatório Pronto!',
      filename 
        ? `Seu relatório "${filename}" foi gerado com sucesso e está pronto para download.`
        : 'Seu relatório foi gerado com sucesso e está pronto para download.',
      7000
    );
  }, [success]);

  const reportError = useCallback((error: string, isRetryable?: boolean) => {
    return addToast({
      type: 'error',
      title: 'Erro no Relatório',
      message: isRetryable 
        ? `${error} Você pode tentar novamente.`
        : error,
      duration: isRetryable ? 6000 : 8000,
    });
  }, [addToast]);

  const reportGenerating = useCallback((estimatedTime?: string) => {
    return info(
      'Relatório em Geração',
      estimatedTime 
        ? `Seu relatório está sendo gerado. Tempo estimado: ${estimatedTime}.`
        : 'Seu relatório está sendo gerado em segundo plano.',
      4000
    );
  }, [info]);

  // Alias for success method
  const showToast = success;

  return {
    toasts,
    addToast,
    removeToast,
    clearAllToasts,
    success,
    error,
    warning,
    info,
    showToast,
    reportSuccess,
    reportError,
    reportGenerating,
  };
};
