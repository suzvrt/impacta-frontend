import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ScrollMemory } from '../../utils/scrollUtils';

interface ScrollRestorationProps {
  /**
   * Routes that should remember their scroll position when navigating away and back
   * Example: ['/projects', '/companies'] 
   */
  rememberScrollRoutes?: string[];
  
  /**
   * Routes that should always scroll to top when navigated to
   * Example: ['/profile', '/login']
   */
  alwaysScrollTopRoutes?: string[];
  
  /**
   * Default scroll behavior for all other routes
   */
  defaultBehavior?: 'scrollToTop' | 'preserve' | 'none';
  
  /**
   * Scroll behavior type
   */
  scrollBehavior?: ScrollBehavior;
  
  /**
   * Delay before scrolling (to allow for content loading)
   */
  scrollDelay?: number;
}

/**
 * Advanced scroll restoration component that handles different scroll behaviors
 * based on route configuration. This gives you fine-grained control over
 * scroll behavior for different parts of your application.
 */
export const ScrollRestoration = ({
  rememberScrollRoutes = [],
  alwaysScrollTopRoutes = [],
  defaultBehavior = 'scrollToTop',
  scrollBehavior = 'smooth',
  scrollDelay = 0
}: ScrollRestorationProps) => {
  const location = useLocation();

  useEffect(() => {
    const currentRoute = location.pathname;
    
    // Save scroll position before navigating away (for remember routes)
    return () => {
      if (rememberScrollRoutes.includes(currentRoute)) {
        ScrollMemory.save(currentRoute);
      }
    };
  }, [location.pathname, rememberScrollRoutes]);

  useEffect(() => {
    const currentRoute = location.pathname;
    
    const handleScroll = () => {
      // Check if current route should always scroll to top
      if (alwaysScrollTopRoutes.includes(currentRoute)) {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: scrollBehavior
        });
        return;
      }

      // Check if current route should remember scroll position
      if (rememberScrollRoutes.includes(currentRoute)) {
        const restored = ScrollMemory.restore(currentRoute, scrollBehavior);
        if (!restored && defaultBehavior === 'scrollToTop') {
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: scrollBehavior
          });
        }
        return;
      }

      // Apply default behavior
      switch (defaultBehavior) {
        case 'scrollToTop':
          window.scrollTo({
            top: 0,
            left: 0,
            behavior: scrollBehavior
          });
          break;
        case 'preserve':
          // Do nothing - keep current scroll position
          break;
        case 'none':
          // Do nothing
          break;
      }
    };

    if (scrollDelay > 0) {
      const timer = setTimeout(handleScroll, scrollDelay);
      return () => clearTimeout(timer);
    } else {
      handleScroll();
    }
  }, [location.pathname, alwaysScrollTopRoutes, rememberScrollRoutes, defaultBehavior, scrollBehavior, scrollDelay]);

  return null;
};

/**
 * Pre-configured scroll restoration for typical app needs
 */
export const DefaultScrollRestoration = () => {
  return (
    <ScrollRestoration
      // Routes that should remember scroll position (like long lists)
      rememberScrollRoutes={['/projects', '/companies']}
      
      // Routes that should always start at top (like forms, profile pages)
      alwaysScrollTopRoutes={[
        '/login', 
        '/profile', 
        '/register/beneficiary-company', 
        '/register/investor-company',
        '/project-registration'
      ]}
      
      // Default behavior for all other routes
      defaultBehavior="scrollToTop"
      
      // Use smooth scrolling
      scrollBehavior="smooth"
      
      // Small delay to allow content to load
      scrollDelay={10}
    />
  );
}; 