/**
 * SCROLL-TO-TOP DESIGN SYSTEM IMPLEMENTATION
 * ==========================================
 * 
 * This file is part of a comprehensive scroll-to-top solution for the Impacta Brasil platform.
 * The solution addresses the issue where users navigate from one page to another and 
 * the new page starts at the same scroll position as the previous page.
 * 
 * PROBLEM SOLVED:
 * When clicking a profile button at the bottom of a project page, the beneficiary 
 * profile page loads at the same scroll position instead of starting at the top.
 * 
 * COMPLETE SOLUTION INCLUDES:
 * 
 * 1. **useScrollToTop Hook** (this file)
 *    - Automatically scrolls to top on route changes
 *    - Provides manual scroll functions
 *    - Tracks scroll position
 * 
 * 2. **ScrollToTopButton Component** (/components/common/ScrollToTop.tsx)
 *    - Floating action button that appears when scrolled down
 *    - Customizable position, size, and threshold
 *    - Smooth scroll animation
 * 
 * 3. **ScrollRestoration Component** (/components/ui/ScrollRestoration.tsx)
 *    - Advanced scroll behavior configuration
 *    - Route-specific scroll handling
 *    - Memory for preserving scroll positions on specific routes
 * 
 * 4. **Scroll Utilities** (/utils/scrollUtils.ts)
 *    - Helper functions for various scroll operations
 *    - ScrollMemory class for position storage
 *    - Element-specific scrolling functions
 * 
 * CURRENT IMPLEMENTATION:
 * - App.tsx uses DefaultScrollRestoration for automatic scroll-to-top
 * - Layout.tsx includes ScrollToTopButton for manual scroll-to-top
 * - All pages now automatically scroll to top when navigated to
 * 
 * USAGE EXAMPLES:
 * 
 * // Basic automatic scroll-to-top on route change
 * import { useScrollToTop } from './hooks/useScrollToTop';
 * useScrollToTop(); // In any component
 * 
 * // Manual scroll with custom behavior
 * import { scrollToTop } from './hooks/useScrollToTop';
 * scrollToTop('instant'); // or 'smooth'
 * 
 * // Track scroll position
 * import { useScrollPosition } from './hooks/useScrollToTop';
 * const { scrollY, isScrolled, scrollToTop } = useScrollPosition();
 * 
 * CUSTOMIZATION:
 * You can modify the DefaultScrollRestoration in App.tsx to change which
 * routes remember their scroll position vs. always scroll to top.
 */

import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Hook that automatically scrolls to top when the route changes
 * @param behavior - Scroll behavior: 'smooth' | 'instant' | 'auto'
 * @param enabled - Whether the scroll-to-top is enabled (default: true)
 */
export const useScrollToTop = (
  behavior: ScrollBehavior = 'smooth',
  enabled: boolean = true
) => {
  const location = useLocation();

  useEffect(() => {
    if (enabled) {
      // Small delay to ensure content is rendered
      const timer = setTimeout(() => {
        window.scrollTo({
          top: 0,
          left: 0,
          behavior: behavior
        });
      }, 0);

      return () => clearTimeout(timer);
    }
  }, [location.pathname, behavior, enabled]);
};

/**
 * Function to manually scroll to top
 * @param behavior - Scroll behavior: 'smooth' | 'instant' | 'auto'
 */
export const scrollToTop = (behavior: ScrollBehavior = 'smooth') => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: behavior
  });
};

/**
 * Hook that provides a scroll-to-top function and current scroll position
 */
export const useScrollPosition = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return {
    scrollY,
    scrollToTop: (behavior: ScrollBehavior = 'smooth') => scrollToTop(behavior),
    isScrolled: scrollY > 0
  };
}; 