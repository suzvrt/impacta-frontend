import { useState, useEffect } from 'react';
import { scrollToTop, useScrollToTop } from '../../hooks/useScrollToTop';

interface ScrollToTopProps {
  /** Minimum scroll distance before showing the button */
  threshold?: number;
  /** Button size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Button position */
  position?: 'bottom-right' | 'bottom-left' | 'bottom-center';
  /** Custom className */
  className?: string;
  /** Whether to show the button */
  show?: boolean;
}

/**
 * A floating action button that appears when user scrolls down
 * and smoothly scrolls back to top when clicked.
 * 
 * @example
 * ```tsx
 * // Basic usage - appears at bottom-right when scrolled down 300px
 * <ScrollToTopButton />
 * 
 * // Custom configuration
 * <ScrollToTopButton 
 *   threshold={500} 
 *   position="bottom-left" 
 *   size="lg" 
 * />
 * 
 * // Always visible (for testing or special cases)
 * <ScrollToTopButton show={true} />
 * ```
 */
export const ScrollToTopButton = ({ 
  threshold = 300,
  size = 'md',
  position = 'bottom-right',
  className = '',
  show
}: ScrollToTopProps) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      setIsVisible(scrollTop > threshold);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [threshold]);

  const handleClick = () => {
    scrollToTop('smooth');
  };

  const getPositionClasses = () => {
    switch (position) {
      case 'bottom-left':
        return 'bottom-6 left-6';
      case 'bottom-center':
        return 'bottom-6 left-1/2 transform -translate-x-1/2';
      case 'bottom-right':
      default:
        return 'bottom-6 right-6';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'w-10 h-10';
      case 'lg':
        return 'w-14 h-14';
      case 'md':
      default:
        return 'w-12 h-12';
    }
  };

  // Use the show prop if provided, otherwise use the scroll-based visibility
  const shouldShow = show !== undefined ? show : isVisible;

  if (!shouldShow) return null;

  return (
    <button
      onClick={handleClick}
      className={`
        fixed z-50 ${getPositionClasses()} ${getSizeClasses()}
        bg-brand-gradient text-white rounded-full shadow-brand-lg
        hover:shadow-brand-xl hover:scale-110 
        transition-all duration-300 ease-out
        focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
        group ${className}
      `}
      aria-label="Scroll to top"
      title="Back to top"
    >
      <svg 
        className="w-5 h-5 mx-auto group-hover:-translate-y-0.5 transition-transform duration-200" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={2} 
          d="M5 10l7-7m0 0l7 7m-7-7v18" 
        />
      </svg>
    </button>
  );
};

/**
 * Invisible component that automatically scrolls to top on route changes.
 * This is a simple version - for more advanced control, use ScrollRestoration.
 * 
 * @example
 * ```tsx
 * // Add to your App component for basic scroll-to-top on route change
 * function App() {
 *   return (
 *     <BrowserRouter>
 *       <ScrollToTopOnRouteChange />
 *       <Routes>
 *         // ... your routes
 *       </Routes>
 *     </BrowserRouter>
 *   );
 * }
 * 
 * // With custom behavior
 * <ScrollToTopOnRouteChange behavior="instant" enabled={true} />
 * ```
 */
export const ScrollToTopOnRouteChange = ({
  behavior = 'smooth',
  enabled = true
}: {
  behavior?: ScrollBehavior;
  enabled?: boolean;
}) => {
  useScrollToTop(behavior, enabled);
  return null;
}; 