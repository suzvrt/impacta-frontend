/**
 * Example components demonstrating scroll functionality
 * These can be used for testing or as reference implementations
 */

import { ScrollToTopButton } from '../common/ScrollToTop';
import { ScrollRestoration } from '../ui/ScrollRestoration';
import { scrollToElement, scrollToTop, ScrollMemory } from '../../utils/scrollUtils';
import { useScrollPosition } from '../../hooks/useScrollToTop';
import { Button } from '../ui/Button';

/**
 * Example page showing different scroll-to-top button configurations
 */
export const ScrollButtonExamples = () => {
  const { scrollY, isScrolled } = useScrollPosition();

  return (
    <div className="space-y-8 p-8">
      <h2 className="text-2xl font-bold">Scroll Button Examples</h2>
      
      {/* Current scroll position indicator */}
      <div className="bg-gray-100 p-4 rounded-lg">
        <p>Current scroll position: {scrollY}px</p>
        <p>Is scrolled: {isScrolled ? 'Yes' : 'No'}</p>
      </div>

      {/* Manual scroll controls */}
      <div className="space-x-4">
        <Button onClick={() => scrollToTop('smooth')}>
          Scroll to Top (Smooth)
        </Button>
        <Button onClick={() => scrollToTop('instant')}>
          Scroll to Top (Instant)
        </Button>
        <Button onClick={() => scrollToElement('bottom-section', 100)}>
          Scroll to Bottom Section
        </Button>
      </div>

      {/* Content to make page scrollable */}
      <div className="space-y-4">
        {Array.from({ length: 20 }, (_, i) => (
          <div key={i} className="bg-blue-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold">Section {i + 1}</h3>
            <p>This is some content to make the page scrollable. Scroll down to see the scroll-to-top button appear.</p>
          </div>
        ))}
      </div>

      <div id="bottom-section" className="bg-red-50 p-6 rounded-lg">
        <h3 className="text-lg font-semibold">Bottom Section</h3>
        <p>You've reached the bottom! The scroll-to-top button should be visible now.</p>
      </div>

      {/* Different scroll button configurations */}
      <ScrollToTopButton threshold={200} position="bottom-right" size="md" />
      
      {/* Uncomment to test different positions */}
      {/* <ScrollToTopButton threshold={300} position="bottom-left" size="sm" /> */}
      {/* <ScrollToTopButton threshold={400} position="bottom-center" size="lg" /> */}
    </div>
  );
};

/**
 * Example showing advanced scroll restoration
 */
export const ScrollRestorationExample = () => {
  return (
    <>
      {/* Custom scroll restoration configuration */}
      <ScrollRestoration
        rememberScrollRoutes={['/projects', '/companies']}
        alwaysScrollTopRoutes={['/login', '/profile']}
        defaultBehavior="scrollToTop"
        scrollBehavior="smooth"
        scrollDelay={50}
      />
      
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-4">Scroll Restoration Example</h2>
        <p className="mb-4">
          This page uses custom scroll restoration. Navigate to different routes to see how 
          scroll position is handled differently based on the route configuration.
        </p>
        
        <div className="space-x-4 mb-8">
          <Button onClick={() => ScrollMemory.save('/current-page')}>
            Save Current Scroll Position
          </Button>
          <Button onClick={() => ScrollMemory.restore('/current-page')}>
            Restore Saved Position
          </Button>
          <Button onClick={() => ScrollMemory.clearAll()}>
            Clear All Saved Positions
          </Button>
        </div>

        {/* Content to scroll through */}
        <div className="space-y-4">
          {Array.from({ length: 15 }, (_, i) => (
            <div key={i} className="bg-green-50 p-6 rounded-lg">
              <h3 className="text-lg font-semibold">Content Block {i + 1}</h3>
              <p>Navigate away and back to see scroll restoration in action.</p>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

/**
 * Hook usage example
 */
export const ScrollHookExample = () => {
  const { scrollY, scrollToTop: hookScrollToTop, isScrolled } = useScrollPosition();

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Scroll Hook Example</h2>
      
      <div className="bg-gray-100 p-4 rounded-lg mb-8">
        <h3 className="font-semibold mb-2">useScrollPosition Hook Data:</h3>
        <ul className="space-y-1">
          <li>Scroll Y: {scrollY}px</li>
          <li>Is Scrolled: {isScrolled ? 'Yes' : 'No'}</li>
        </ul>
        <Button 
          onClick={() => hookScrollToTop('smooth')} 
          className="mt-4"
        >
          Scroll to Top (from hook)
        </Button>
      </div>

      {/* Scrollable content */}
      <div className="space-y-4">
        {Array.from({ length: 10 }, (_, i) => (
          <div key={i} className="bg-purple-50 p-6 rounded-lg">
            <h3 className="text-lg font-semibold">Hook Example Section {i + 1}</h3>
            <p>Scroll to see the hook values update in real-time above.</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Export the AlertModalExamples from this examples directory
export { AlertModalExamples } from './AlertModalExamples'; 