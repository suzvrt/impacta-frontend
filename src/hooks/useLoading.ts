import { useState, useCallback } from 'react';

interface LoadingState {
  isLoading: boolean;
  error: string | null;
  message: string;
}

interface UseLoadingOptions {
  initialMessage?: string;
  errorMessage?: string;
}

export const useLoading = (options: UseLoadingOptions = {}) => {
  const [state, setState] = useState<LoadingState>({
    isLoading: false,
    error: null,
    message: options.initialMessage || 'Carregando...'
  });

  const startLoading = useCallback((message?: string) => {
    setState(prev => ({
      ...prev,
      isLoading: true,
      error: null,
      message: message || prev.message
    }));
  }, []);

  const stopLoading = useCallback(() => {
    setState(prev => ({
      ...prev,
      isLoading: false,
      error: null
    }));
  }, []);

  const setError = useCallback((error: string | Error) => {
    setState(prev => ({
      ...prev,
      isLoading: false,
      error: error instanceof Error ? error.message : error
    }));
  }, []);

  const setMessage = useCallback((message: string) => {
    setState(prev => ({
      ...prev,
      message
    }));
  }, []);

  const reset = useCallback(() => {
    setState({
      isLoading: false,
      error: null,
      message: options.initialMessage || 'Carregando...'
    });
  }, [options.initialMessage]);

  // Utility function to wrap async operations
  const withLoading = useCallback(async <T>(
    operation: () => Promise<T>,
    loadingMessage?: string
  ): Promise<T> => {
    try {
      startLoading(loadingMessage);
      const result = await operation();
      stopLoading();
      return result;
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Erro desconhecido');
      throw error;
    }
  }, [startLoading, stopLoading, setError]);

  return {
    ...state,
    startLoading,
    stopLoading,
    setError,
    setMessage,
    reset,
    withLoading
  };
}; 