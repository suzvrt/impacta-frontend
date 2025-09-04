import { useState, useEffect, useRef, useCallback } from 'react';
import { projectsApi } from '../services/api';

export interface ReportStatus {
  reportId: number | null;
  status: 'idle' | 'generating' | 'completed' | 'failed' | 'not_found';
  progress?: number;
  cloudinaryUrl?: string;
  filename?: string;
  errorMessage?: string;
  estimatedCompletion?: string;
  message?: string;
}

interface UseReportPollingOptions {
  projectId: number;
  onStatusChange?: (status: ReportStatus) => void;
  onComplete?: (status: ReportStatus) => void;
  onError?: (error: string) => void;
  maxRetries?: number;
  adaptivePolling?: boolean;
}

/**
 * Hook customizado para polling inteligente de status de relatório
 * Com cleanup automático, retry logic e polling adaptativo
 */
export const useReportPolling = (options: UseReportPollingOptions) => {
  const {
    projectId,
    onStatusChange,
    onComplete,
    onError,
    maxRetries = 3,
    adaptivePolling = true,
  } = options;

  const [status, setStatus] = useState<ReportStatus>({
    reportId: null,
    status: 'idle',
  });

  const [isPolling, setIsPolling] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pollingRef = useRef<NodeJS.Timeout | null>(null);
  const retryCountRef = useRef(0);
  const mountedRef = useRef(true);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      mountedRef.current = false;
      if (pollingRef.current) {
        clearTimeout(pollingRef.current);
      }
    };
  }, []);

  /**
   * Calcula intervalo de polling baseado no progresso
   */
  const getPollingInterval = useCallback((progress?: number): number => {
    if (!adaptivePolling) return 3000;

    // Polling mais frequente quando próximo da conclusão
    if (progress && progress > 80) return 1000;
    if (progress && progress > 50) return 1500;
    if (progress && progress > 20) return 2000;
    return 3000;
  }, [adaptivePolling]);

  /**
   * Executa uma verificação de status
   */
  const pollStatus = useCallback(async (): Promise<void> => {
    if (!mountedRef.current) return;

    try {
      const data = await projectsApi.getReportStatus(projectId);
      
      if (!mountedRef.current) return;

      const newStatus: ReportStatus = {
        reportId: data.reportId,
        status: data.status as ReportStatus['status'],
        progress: data.progress,
        cloudinaryUrl: data.cloudinaryUrl,
        filename: data.filename,
        errorMessage: data.errorMessage,
        estimatedCompletion: data.estimatedCompletion,
        message: data.message,
      };

      setStatus(newStatus);
      setError(null);
      retryCountRef.current = 0; // Reset retry count on success

      // Callback para mudança de status
      onStatusChange?.(newStatus);

      // Se concluído ou falhado, parar polling
      if (data.status === 'completed' || data.status === 'failed') {
        setIsPolling(false);
        onComplete?.(newStatus);
        return;
      }

      // Continuar polling com intervalo adaptativo
      if (mountedRef.current && isPolling) {
        const interval = getPollingInterval(data.progress);
        pollingRef.current = setTimeout(pollStatus, interval);
      }

    } catch (error: any) {
      if (!mountedRef.current) return;

      console.error('Error polling report status:', error);
      retryCountRef.current++;

      // Se excedeu tentativas, parar polling
      if (retryCountRef.current >= maxRetries) {
        const errorMessage = error.message || 'Erro ao verificar status do relatório';
        setError(errorMessage);
        setIsPolling(false);
        onError?.(errorMessage);
        return;
      }

      // Retry com backoff exponencial
      const retryDelay = Math.min(1000 * Math.pow(2, retryCountRef.current), 10000);
      if (mountedRef.current && isPolling) {
        pollingRef.current = setTimeout(pollStatus, retryDelay);
      }
    }
  }, [projectId, isPolling, getPollingInterval, maxRetries, onStatusChange, onComplete, onError]);

  /**
   * Inicia o polling
   */
  const startPolling = useCallback((initialReportId?: number) => {
    if (isPolling) return; // Já está fazendo polling

    setIsPolling(true);
    setError(null);
    retryCountRef.current = 0;

    if (initialReportId) {
      setStatus(prev => ({
        ...prev,
        reportId: initialReportId,
        status: 'generating',
      }));
    }

    // Começar polling após pequeno delay
    pollingRef.current = setTimeout(pollStatus, 1000);
  }, [isPolling, pollStatus]);

  /**
   * Para o polling
   */
  const stopPolling = useCallback(() => {
    setIsPolling(false);
    if (pollingRef.current) {
      clearTimeout(pollingRef.current);
      pollingRef.current = null;
    }
  }, []);

  /**
   * Reseta o status
   */
  const resetStatus = useCallback(() => {
    stopPolling();
    setStatus({
      reportId: null,
      status: 'idle',
    });
    setError(null);
    retryCountRef.current = 0;
  }, [stopPolling]);

  /**
   * Inicia geração de relatório e polling
   */
  const startReportGeneration = useCallback(async (
    options?: { reportType?: string; investorId?: number }
  ): Promise<void> => {
    try {
      setError(null);
      setStatus(prev => ({ ...prev, status: 'generating' }));

      const data = await projectsApi.startReportGeneration(projectId, options);
      
      if (!mountedRef.current) return;

      const newStatus: ReportStatus = {
        reportId: data.reportId,
        status: 'generating',
        message: data.message,
      };

      setStatus(newStatus);
      startPolling(data.reportId);

    } catch (error: any) {
      if (!mountedRef.current) return;

      const errorMessage = error.message || 'Erro ao iniciar geração do relatório';
      setError(errorMessage);
      setStatus(prev => ({ ...prev, status: 'idle' }));
      onError?.(errorMessage);
    }
  }, [projectId, startPolling, onError]);

  return {
    status,
    isPolling,
    error,
    startReportGeneration,
    startPolling,
    stopPolling,
    resetStatus,
  };
};
