import { useEffect } from 'react';

/**
 * Hook to ensure scrollbar stability and prevent layout shift
 * This hook forces the scrollbar to always be visible to prevent
 * the content from shifting when the scrollbar appears/disappears
 */
export const useScrollbarStability = () => {
  useEffect(() => {
    // Force scrollbar to always be visible
    const html = document.documentElement;
    const body = document.body;
    
    // Set overflow-y to scroll to ensure scrollbar is always present
    html.style.overflowY = 'scroll';
    body.style.overflowY = 'scroll';
    
    // Add scrollbar-gutter for modern browsers
    html.style.scrollbarGutter = 'stable';
    
    // Cleanup function to restore original state if needed
    return () => {
      html.style.overflowY = '';
      body.style.overflowY = '';
      html.style.scrollbarGutter = '';
    };
  }, []);
};
