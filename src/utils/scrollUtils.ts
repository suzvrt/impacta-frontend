/**
 * Scroll utility functions for the application
 */

/**
 * Smoothly scroll to a specific element
 * @param elementId - The ID of the element to scroll to
 * @param offset - Additional offset from the element (useful for fixed headers)
 * @param behavior - Scroll behavior
 */
export const scrollToElement = (
  elementId: string, 
  offset: number = 0, 
  behavior: ScrollBehavior = 'smooth'
) => {
  const element = document.getElementById(elementId);
  if (element) {
    const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
    const offsetPosition = elementPosition - offset;

    window.scrollTo({
      top: offsetPosition,
      behavior: behavior
    });
  }
};

/**
 * Scroll to top of the page
 * @param behavior - Scroll behavior
 */
export const scrollToTop = (behavior: ScrollBehavior = 'smooth') => {
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: behavior
  });
};

/**
 * Scroll to bottom of the page
 * @param behavior - Scroll behavior
 */
export const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
  window.scrollTo({
    top: document.body.scrollHeight,
    left: 0,
    behavior: behavior
  });
};

/**
 * Get current scroll position
 * @returns Object with x and y scroll positions
 */
export const getScrollPosition = () => {
  return {
    x: window.pageXOffset || document.documentElement.scrollLeft,
    y: window.pageYOffset || document.documentElement.scrollTop
  };
};

/**
 * Check if an element is in viewport
 * @param element - The element to check
 * @param threshold - Percentage of element that should be visible (0-1)
 * @returns boolean indicating if element is visible
 */
export const isElementInViewport = (element: HTMLElement, threshold: number = 0.5): boolean => {
  const rect = element.getBoundingClientRect();
  const elementHeight = rect.bottom - rect.top;
  const elementWidth = rect.right - rect.left;
  
  return (
    rect.top >= -(elementHeight * (1 - threshold)) &&
    rect.left >= -(elementWidth * (1 - threshold)) &&
    rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) + (elementHeight * (1 - threshold)) &&
    rect.right <= (window.innerWidth || document.documentElement.clientWidth) + (elementWidth * (1 - threshold))
  );
};

/**
 * Scroll position storage for navigation memory
 */
export class ScrollMemory {
  private static positions: Map<string, number> = new Map();

  /**
   * Save scroll position for a specific route
   * @param route - The route path
   * @param position - Scroll position (defaults to current position)
   */
  static save(route: string, position?: number): void {
    const scrollY = position !== undefined ? position : getScrollPosition().y;
    this.positions.set(route, scrollY);
  }

  /**
   * Restore scroll position for a specific route
   * @param route - The route path
   * @param behavior - Scroll behavior
   * @returns boolean indicating if position was restored
   */
  static restore(route: string, behavior: ScrollBehavior = 'instant'): boolean {
    const position = this.positions.get(route);
    if (position !== undefined) {
      window.scrollTo({
        top: position,
        left: 0,
        behavior: behavior
      });
      return true;
    }
    return false;
  }

  /**
   * Clear saved position for a route
   * @param route - The route path
   */
  static clear(route: string): void {
    this.positions.delete(route);
  }

  /**
   * Clear all saved positions
   */
  static clearAll(): void {
    this.positions.clear();
  }
}

/**
 * Debounced scroll event handler
 * @param callback - Function to call on scroll
 * @param delay - Debounce delay in milliseconds
 * @returns Cleanup function
 */
export const onScrollDebounced = (callback: (event: Event) => void, delay: number = 100) => {
  let timeoutId: NodeJS.Timeout | null = null;
  
  const debouncedCallback = (event: Event) => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    timeoutId = setTimeout(() => callback(event), delay);
  };

  window.addEventListener('scroll', debouncedCallback);
  
  return () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
    window.removeEventListener('scroll', debouncedCallback);
  };
}; 