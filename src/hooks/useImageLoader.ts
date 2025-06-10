import { useState, useEffect, useCallback } from 'react';

interface UseImageLoaderOptions {
  src?: string;
  fallbackSrc?: string;
  onLoad?: () => void;
  onError?: () => void;
  retryAttempts?: number;
  retryDelay?: number;
}

interface UseImageLoaderReturn {
  isLoading: boolean;
  hasError: boolean;
  currentSrc: string | undefined;
  retry: () => void;
  retryCount: number;
}

/**
 * Custom hook for handling image loading with error states and retry logic
 */
export const useImageLoader = ({
  src,
  fallbackSrc,
  onLoad,
  onError,
  retryAttempts = 2,
  retryDelay = 1000
}: UseImageLoaderOptions): UseImageLoaderReturn => {
  const [isLoading, setIsLoading] = useState(!!src);
  const [hasError, setHasError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [currentSrc, setCurrentSrc] = useState<string | undefined>(src);

  const resetState = useCallback(() => {
    setIsLoading(!!src);
    setHasError(false);
    setRetryCount(0);
    setCurrentSrc(src);
  }, [src]);

  const handleLoad = useCallback(() => {
    setIsLoading(false);
    setHasError(false);
    onLoad?.();
  }, [onLoad]);

  const handleError = useCallback(() => {
    setIsLoading(false);
    
    if (retryCount < retryAttempts) {
      // Retry after delay
      setTimeout(() => {
        setRetryCount(prev => prev + 1);
        setIsLoading(true);
        setHasError(false);
        // Force refresh by adding cache buster
        setCurrentSrc(`${src}?retry=${retryCount + 1}`);
      }, retryDelay);
    } else {
      // All retries exhausted
      setHasError(true);
      if (fallbackSrc && currentSrc !== fallbackSrc) {
        setCurrentSrc(fallbackSrc);
        setIsLoading(true);
        setHasError(false);
      } else {
        onError?.();
      }
    }
  }, [src, fallbackSrc, retryCount, retryAttempts, retryDelay, onError, currentSrc]);

  const retry = useCallback(() => {
    if (src) {
      setRetryCount(0);
      setIsLoading(true);
      setHasError(false);
      setCurrentSrc(`${src}?manual-retry=${Date.now()}`);
    }
  }, [src]);

  // Reset when src changes
  useEffect(() => {
    resetState();
  }, [resetState]);

  // Preload image when currentSrc changes
  useEffect(() => {
    if (!currentSrc) {
      setIsLoading(false);
      return;
    }

    const img = new Image();
    img.onload = handleLoad;
    img.onerror = handleError;
    img.src = currentSrc;

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [currentSrc, handleLoad, handleError]);

  return {
    isLoading,
    hasError,
    currentSrc,
    retry,
    retryCount
  };
};

/**
 * Simplified hook for basic image loading without retry logic
 */
export const useSimpleImageLoader = (src?: string) => {
  const [isLoading, setIsLoading] = useState(!!src);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!src) {
      setIsLoading(false);
      setHasError(false);
      return;
    }

    setIsLoading(true);
    setHasError(false);

    const img = new Image();
    
    img.onload = () => {
      setIsLoading(false);
      setHasError(false);
    };
    
    img.onerror = () => {
      setIsLoading(false);
      setHasError(true);
    };
    
    img.src = src;

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  return { isLoading, hasError };
};

/**
 * Hook for measuring image load performance
 */
export const useImagePerformance = (src?: string) => {
  const [loadTime, setLoadTime] = useState<number | null>(null);
  const [imageSize, setImageSize] = useState<{ width: number; height: number } | null>(null);

  useEffect(() => {
    if (!src) return;

    const startTime = performance.now();
    const img = new Image();

    img.onload = () => {
      const endTime = performance.now();
      setLoadTime(endTime - startTime);
      setImageSize({ width: img.naturalWidth, height: img.naturalHeight });
    };

    img.onerror = () => {
      setLoadTime(-1); // Error indicator
      setImageSize(null);
    };

    img.src = src;

    return () => {
      img.onload = null;
      img.onerror = null;
    };
  }, [src]);

  return { loadTime, imageSize };
};

export default useImageLoader; 