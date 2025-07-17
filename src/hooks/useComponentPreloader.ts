import { useEffect, useCallback, useRef, useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  preloadComponent,
  preloadComponentsForRole,
  preloadComponentsForRoute,
  initializeCommonPreloads,
  preloadStrategies,
  getPreloadMetrics,
  heavyComponents,
  type PreloadConfig
} from '../utils/componentPreloader';

// Hook for component preloading
export function useComponentPreloader() {
  const location = useLocation();
  const hasInitialized = useRef(false);
  
  // Initialize preloading system on mount
  useEffect(() => {
    if (!hasInitialized.current) {
      initializeCommonPreloads();
      preloadComponentsForRoute(location.pathname);
      hasInitialized.current = true;
    }
  }, [location.pathname]);
  
  // Preload single component
  const preload = useCallback((componentName: string, config?: PreloadConfig) => {
    preloadComponent(componentName, config);
  }, []);
  
  // Preload for specific role
  const preloadForRole = useCallback((userRole: string) => {
    preloadComponentsForRole(userRole);
  }, []);
  
  // Preload for specific route
  const preloadForRoute = useCallback((route: string) => {
    preloadComponentsForRoute(route);
  }, []);
  
  // Check if component is loaded
  const isComponentLoaded = useCallback((componentName: string) => {
    // Simple check - if component exists in registry, consider it available
    return !!heavyComponents[componentName as keyof typeof heavyComponents];
  }, []);
  
  return {
    preload,
    preloadForRole,
    preloadForRoute,
    isComponentLoaded,
  };
}

// Hook for role-based preloading
export function useRoleBasedPreloading(userRole: string) {
  const { preloadForRole } = useComponentPreloader();
  
  useEffect(() => {
    if (userRole) {
      preloadForRole(userRole);
    }
  }, [userRole, preloadForRole]);
}

// Hook for route-based preloading
export function useRouteBasedPreloading() {
  const location = useLocation();
  const { preloadForRoute } = useComponentPreloader();
  
  useEffect(() => {
    preloadForRoute(location.pathname);
  }, [location.pathname, preloadForRoute]);
}

// Hook for interaction-based preloading
export function useInteractionPreloading() {
  const { preload } = useComponentPreloader();
  
  const preloadOnHover = useCallback((componentName: string) => {
    return () => preload(componentName, preloadStrategies.onInteraction);
  }, [preload]);
  
  const preloadOnClick = useCallback((componentName: string) => {
    return () => preload(componentName, preloadStrategies.immediate);
  }, [preload]);
  
  const preloadOnFocus = useCallback((componentName: string) => {
    return () => preload(componentName, preloadStrategies.onInteraction);
  }, [preload]);
  
  return {
    preloadOnHover,
    preloadOnClick,
    preloadOnFocus,
  };
}

// Hook for lazy loading with preloading capability
export const useLazyWithPreload = (
  componentName: string,
  config: PreloadConfig = preloadStrategies.onIdle
) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const preload = useCallback(async () => {
    try {
      await preloadComponent(componentName, config);
      setIsLoaded(true);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to preload component'));
    }
  }, [componentName, config]);

  const component = useMemo(() => {
    const heavyComponent = heavyComponents[componentName as keyof typeof heavyComponents];
    return heavyComponent ? heavyComponent.component : null;
  }, [componentName]);

  return { component, isLoaded, error, preload };
};

// Hook for performance monitoring
export function usePreloadMetrics() {
  const [metrics, setMetrics] = useState(getPreloadMetrics());
  
  const refreshMetrics = useCallback(() => {
    setMetrics(getPreloadMetrics());
  }, []);
  
  const logMetrics = useCallback(() => {
    const currentMetrics = getPreloadMetrics();
    console.log('Preload Metrics:', currentMetrics);
    console.log('Total components tracked:', currentMetrics.length);
    console.log('Successful loads:', currentMetrics.filter(m => m.success).length);
    console.log('Failed loads:', currentMetrics.filter(m => !m.success).length);
  }, []);
  
  return {
    metrics,
    refreshMetrics,
    logMetrics,
  };
} 