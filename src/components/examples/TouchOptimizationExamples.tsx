import React, { useState } from 'react';
import { designSystem } from '../../styles/components';

/**
 * TouchOptimizationExamples Component
 * 
 * Demonstrates all touch optimization patterns available in the É Divino design system.
 * These patterns ensure excellent mobile usability by meeting accessibility guidelines
 * and providing proper touch target sizes and feedback.
 */
const TouchOptimizationExamples: React.FC = () => {
  const [longPressTimer, setLongPressTimer] = useState<number | null>(null);
  const [longPressActive, setLongPressActive] = useState(false);

  const handleTouchStart = (buttonId: string) => {
    // Long press detection
    const timer = window.setTimeout(() => {
      setLongPressActive(true);
      console.log(`Long press detected on ${buttonId}`);
    }, 800);
    
    setLongPressTimer(timer);
  };

  const handleTouchEnd = () => {
    setLongPressActive(false);
    if (longPressTimer) {
      clearTimeout(longPressTimer);
      setLongPressTimer(null);
    }
  };

  const handleGestureDemo = (gesture: string) => {
    console.log(`${gesture} gesture detected`);
  };

  return (
    <div className={`${designSystem.container} py-8`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className={designSystem.heading.h1}>
            Touch Optimization Examples
          </h1>
          <p className={designSystem.heading.subtitle}>
            Comprehensive demonstration of touch optimization patterns for mobile-first UX
          </p>
        </div>

        <div className="space-y-12">
          
          {/* Touch Target Sizes */}
          <section>
            <h2 className={designSystem.heading.h2}>1. Touch Target Sizes</h2>
            <p className="text-gray-600 mb-6">
              Meeting accessibility guidelines with proper touch target dimensions
            </p>
            
            <div className="space-y-8">
              {/* Platform Guidelines */}
              <div>
                <h3 className={designSystem.heading.h3}>Platform Guidelines</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  <div className="text-center">
                    <button className={`${designSystem.touchOptimization.iosTouch} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg mb-2`}>
                      iOS
                    </button>
                    <p className="text-xs text-gray-600">44pt minimum</p>
                  </div>
                  
                  <div className="text-center">
                    <button className={`${designSystem.touchOptimization.androidTouch} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg mb-2`}>
                      Android
                    </button>
                    <p className="text-xs text-gray-600">48dp minimum</p>
                  </div>
                  
                  <div className="text-center">
                    <button className={`${designSystem.touchOptimization.touchComfortable} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg mb-2`}>
                      Comfortable
                    </button>
                    <p className="text-xs text-gray-600">56px optimal</p>
                  </div>
                  
                  <div className="text-center">
                    <button className={`${designSystem.touchOptimization.touchLarge} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg mb-2`}>
                      Large
                    </button>
                    <p className="text-xs text-gray-600">64px generous</p>
                  </div>
                  
                  <div className="text-center">
                    <button className={`${designSystem.touchOptimization.touchXLarge} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg mb-2`}>
                      XL
                    </button>
                    <p className="text-xs text-gray-600">72px spacious</p>
                  </div>
                </div>
              </div>

              {/* Button Touch Targets */}
              <div>
                <h3 className={designSystem.heading.h3}>Button Touch Targets</h3>
                <div className="flex flex-wrap gap-4 items-center">
                  <button className={`${designSystem.touchOptimization.buttonTouchSmall} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}>
                    Small Button
                  </button>
                  <button className={`${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}>
                    Medium Button
                  </button>
                  <button className={`${designSystem.touchOptimization.buttonTouchLarge} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}>
                    Large Button
                  </button>
                  <button className={`${designSystem.touchOptimization.buttonTouchXL} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}>
                    Extra Large Button
                  </button>
                </div>
              </div>

              {/* Icon Touch Targets */}
              <div>
                <h3 className={designSystem.heading.h3}>Icon Touch Targets</h3>
                <div className="flex flex-wrap gap-4 items-center">
                  <button className={`${designSystem.touchOptimization.iconTouchSmall} ${designSystem.touchOptimization.touchFeedback} bg-gray-100 rounded-lg flex items-center justify-center`}>
                    ⚙️
                  </button>
                  <button className={`${designSystem.touchOptimization.iconTouchMedium} ${designSystem.touchOptimization.touchFeedback} bg-gray-100 rounded-lg flex items-center justify-center`}>
                    ⚙️
                  </button>
                  <button className={`${designSystem.touchOptimization.iconTouchLarge} ${designSystem.touchOptimization.touchFeedback} bg-gray-100 rounded-lg flex items-center justify-center`}>
                    ⚙️
                  </button>
                  <button className={`${designSystem.touchOptimization.iconTouchXL} ${designSystem.touchOptimization.touchFeedback} bg-gray-100 rounded-lg flex items-center justify-center`}>
                    ⚙️
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Touch Feedback */}
          <section>
            <h2 className={designSystem.heading.h2}>2. Touch Feedback</h2>
            <p className="text-gray-600 mb-6">
              Visual and haptic feedback for touch interactions
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className={designSystem.heading.h3}>Feedback Styles</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <button 
                    className={`${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}
                    onTouchStart={() => handleTouchStart('feedback')}
                    onTouchEnd={handleTouchEnd}
                    onMouseDown={() => handleTouchStart('feedback')}
                    onMouseUp={handleTouchEnd}
                  >
                    Standard Feedback
                  </button>
                  
                  <button className={`${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchFeedbackSubtle} bg-divino-500 text-white rounded-lg`}>
                    Subtle Feedback
                  </button>
                  
                  <button className={`${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchFeedbackStrong} bg-divino-500 text-white rounded-lg`}>
                    Strong Feedback
                  </button>
                  
                  <button className={`${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchGlow} bg-divino-500 text-white rounded-lg`}>
                    Glow Feedback
                  </button>
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Touch States</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <button className={`${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchEnabled} bg-divino-500 text-white rounded-lg`}>
                    Enabled
                  </button>
                  
                  <button className={`${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchDisabled} bg-divino-500 text-white rounded-lg`}>
                    Disabled
                  </button>
                  
                  <button className={`${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchLoading} bg-divino-500 text-white rounded-lg`}>
                    Loading
                  </button>
                  
                  <button className={`${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchActive} border border-divino-500 rounded-lg`}>
                    Active
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Form Touch Targets */}
          <section>
            <h2 className={designSystem.heading.h2}>3. Form Touch Targets</h2>
            <p className="text-gray-600 mb-6">
              Touch-optimized form elements for better mobile input
            </p>
            
            <div className={designSystem.touchOptimization.formTouch}>
              <div>
                <label className={`${designSystem.touchOptimization.labelTouch} block text-sm font-medium text-gray-700 mb-2`}>
                  Standard Input
                </label>
                <input
                  type="text"
                  placeholder="Touch-optimized input"
                  className={`${designSystem.touchOptimization.inputTouch} w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-divino-500/20 focus:border-divino-500`}
                />
              </div>
              
              <div>
                <label className={`${designSystem.touchOptimization.labelTouch} block text-sm font-medium text-gray-700 mb-2`}>
                  Large Input
                </label>
                <input
                  type="text"
                  placeholder="Large touch-optimized input"
                  className={`${designSystem.touchOptimization.inputTouchLarge} w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-divino-500/20 focus:border-divino-500`}
                />
              </div>
              
              <div>
                <label className={`${designSystem.touchOptimization.labelTouch} block text-sm font-medium text-gray-700 mb-2`}>
                  Checkbox Options
                </label>
                <div className="space-y-3">
                  <label className={`${designSystem.touchOptimization.labelTouch} flex items-center`}>
                    <input
                      type="checkbox"
                      className={`${designSystem.touchOptimization.checkboxTouch} text-divino-500 border-gray-300 rounded focus:ring-divino-500/20`}
                    />
                    <span className="ml-3">Standard checkbox</span>
                  </label>
                  
                  <label className={`${designSystem.touchOptimization.labelTouch} flex items-center`}>
                    <input
                      type="checkbox"
                      className={`${designSystem.touchOptimization.checkboxTouchLarge} text-divino-500 border-gray-300 rounded focus:ring-divino-500/20`}
                    />
                    <span className="ml-3">Large checkbox</span>
                  </label>
                </div>
              </div>
              
              <div>
                <label className={`${designSystem.touchOptimization.labelTouch} block text-sm font-medium text-gray-700 mb-2`}>
                  Toggle Switches
                </label>
                <div className="space-y-3">
                  <label className={`${designSystem.touchOptimization.labelTouch} flex items-center`}>
                    <button
                      type="button"
                      className={`${designSystem.touchOptimization.switchTouch} bg-gray-200 rounded-full relative inline-flex items-center cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-divino-500/20`}
                    >
                      <span className="w-5 h-5 bg-white rounded-full shadow transform transition-transform translate-x-0.5" />
                    </button>
                    <span className="ml-3">Standard switch</span>
                  </label>
                  
                  <label className={`${designSystem.touchOptimization.labelTouch} flex items-center`}>
                    <button
                      type="button"
                      className={`${designSystem.touchOptimization.switchTouchLarge} bg-gray-200 rounded-full relative inline-flex items-center cursor-pointer transition-colors focus:outline-none focus:ring-2 focus:ring-divino-500/20`}
                    >
                      <span className="w-6 h-6 bg-white rounded-full shadow transform transition-transform translate-x-0.5" />
                    </button>
                    <span className="ml-3">Large switch</span>
                  </label>
                </div>
              </div>
            </div>
          </section>

          {/* Navigation Touch Targets */}
          <section>
            <h2 className={designSystem.heading.h2}>4. Navigation Touch Targets</h2>
            <p className="text-gray-600 mb-6">
              Touch-optimized navigation patterns for mobile interfaces
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className={designSystem.heading.h3}>Navigation Items</h3>
                <nav className="bg-white border border-gray-200 rounded-lg">
                  <a href="#" className={`${designSystem.touchOptimization.navTouch} border-b border-gray-200 hover:bg-gray-50`}>
                    <span className="text-gray-700">Home</span>
                  </a>
                  <a href="#" className={`${designSystem.touchOptimization.navTouch} border-b border-gray-200 hover:bg-gray-50`}>
                    <span className="text-gray-700">Projects</span>
                  </a>
                  <a href="#" className={`${designSystem.touchOptimization.navTouchLarge} border-b border-gray-200 hover:bg-gray-50`}>
                    <span className="text-gray-700">Large Nav Item</span>
                  </a>
                  <a href="#" className={`${designSystem.touchOptimization.navTouch} hover:bg-gray-50`}>
                    <span className="text-gray-700">About</span>
                  </a>
                </nav>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Tab Navigation</h3>
                <div className="flex bg-gray-100 rounded-lg p-1">
                  <button className={`${designSystem.touchOptimization.tabTouch} ${designSystem.touchOptimization.touchActive} rounded-md`}>
                    Tab 1
                  </button>
                  <button className={`${designSystem.touchOptimization.tabTouch} text-gray-600 hover:text-gray-800 rounded-md`}>
                    Tab 2
                  </button>
                  <button className={`${designSystem.touchOptimization.tabTouchLarge} text-gray-600 hover:text-gray-800 rounded-md`}>
                    Large Tab
                  </button>
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Breadcrumbs</h3>
                <nav className="flex">
                  <a href="#" className={`${designSystem.touchOptimization.breadcrumbTouch} text-divino-500 hover:text-divino-600`}>
                    Home
                  </a>
                  <span className="mx-2 text-gray-400">/</span>
                  <a href="#" className={`${designSystem.touchOptimization.breadcrumbTouch} text-divino-500 hover:text-divino-600`}>
                    Projects
                  </a>
                  <span className="mx-2 text-gray-400">/</span>
                  <span className={`${designSystem.touchOptimization.breadcrumbTouch} text-gray-500`}>
                    Current Page
                  </span>
                </nav>
              </div>
            </div>
          </section>

          {/* Touch Spacing */}
          <section>
            <h2 className={designSystem.heading.h2}>5. Touch Spacing</h2>
            <p className="text-gray-600 mb-6">
              Proper spacing between touch targets to prevent accidental touches
            </p>
            
            <div className="space-y-6">
              <div>
                <h3 className={designSystem.heading.h3}>Button Spacing</h3>
                <div className="space-y-4">
                  <div className={`flex ${designSystem.touchOptimization.touchSpacingTight}`}>
                    <button className={`${designSystem.touchOptimization.buttonTouchSmall} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}>
                      Tight
                    </button>
                    <button className={`${designSystem.touchOptimization.buttonTouchSmall} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}>
                      Spacing
                    </button>
                  </div>
                  
                  <div className={`flex ${designSystem.touchOptimization.touchSpacingNormal}`}>
                    <button className={`${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}>
                      Normal
                    </button>
                    <button className={`${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}>
                      Spacing
                    </button>
                  </div>
                  
                  <div className={`flex ${designSystem.touchOptimization.touchSpacingComfortable}`}>
                    <button className={`${designSystem.touchOptimization.buttonTouchLarge} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}>
                      Comfortable
                    </button>
                    <button className={`${designSystem.touchOptimization.buttonTouchLarge} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}>
                      Spacing
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Gesture Areas */}
          <section>
            <h2 className={designSystem.heading.h2}>6. Gesture Areas</h2>
            <p className="text-gray-600 mb-6">
              Touch areas optimized for swipe, drag, and other gestures
            </p>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div
                  className={`${designSystem.touchOptimization.gestureArea} ${designSystem.touchOptimization.gestureSwipe} bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center cursor-grab active:cursor-grabbing`}
                  onTouchStart={() => handleGestureDemo('Horizontal swipe')}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">↔️</div>
                    <p className="text-sm text-gray-600">Horizontal Swipe</p>
                  </div>
                </div>
                
                <div
                  className={`${designSystem.touchOptimization.gestureArea} ${designSystem.touchOptimization.gestureSwipeY} bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center cursor-grab active:cursor-grabbing`}
                  onTouchStart={() => handleGestureDemo('Vertical swipe')}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">↕️</div>
                    <p className="text-sm text-gray-600">Vertical Swipe</p>
                  </div>
                </div>
                
                <div
                  className={`${designSystem.touchOptimization.gestureArea} ${designSystem.touchOptimization.gesturePinch} bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center`}
                  onTouchStart={() => handleGestureDemo('Pinch/zoom')}
                >
                  <div className="text-center">
                    <div className="text-2xl mb-2">🤏</div>
                    <p className="text-sm text-gray-600">Pinch/Zoom</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Draggable Elements</h3>
                <div className="space-y-4">
                  <div
                    className={`${designSystem.touchOptimization.dragTouch} ${designSystem.touchOptimization.buttonTouchLarge} bg-divino-500 text-white rounded-lg inline-flex items-center justify-center`}
                    draggable
                  >
                    🔄 Draggable Item
                  </div>
                  
                  <div
                    className={`${designSystem.touchOptimization.sortableTouch} ${designSystem.touchOptimization.listItemTouch} bg-white border border-gray-200 rounded-lg`}
                  >
                    ≡ Sortable List Item
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Advanced Touch Patterns */}
          <section>
            <h2 className={designSystem.heading.h2}>7. Advanced Touch Patterns</h2>
            <p className="text-gray-600 mb-6">
              Long press, double tap, and other advanced touch interactions
            </p>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <button
                  className={`${designSystem.touchOptimization.longPressTouch} ${designSystem.touchOptimization.buttonTouchLarge} bg-divino-500 text-white rounded-lg ${longPressActive ? 'animate-long-press' : ''}`}
                  onTouchStart={() => handleTouchStart('longpress')}
                  onTouchEnd={handleTouchEnd}
                  onMouseDown={() => handleTouchStart('longpress')}
                  onMouseUp={handleTouchEnd}
                >
                  Long Press Me (800ms)
                </button>
                
                <button
                  className={`${designSystem.touchOptimization.doubleTapTouch} ${designSystem.touchOptimization.buttonTouchLarge} bg-divino-500 text-white rounded-lg`}
                  onDoubleClick={() => handleGestureDemo('Double tap')}
                >
                  Double Tap Me
                </button>
              </div>
            </div>
          </section>

          {/* Responsive Touch Targets */}
          <section>
            <h2 className={designSystem.heading.h2}>8. Responsive Touch Targets</h2>
            <p className="text-gray-600 mb-6">
              Touch targets that adapt to different screen sizes and devices
            </p>
            
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <button className={`${designSystem.touchOptimization.responsiveTouch} ${designSystem.touchOptimization.responsivePadding} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg`}>
                  Responsive Size
                </button>
                
                <button className={`${designSystem.touchOptimization.mobileTouch} ${designSystem.touchOptimization.tabletTouch} ${designSystem.touchOptimization.desktopTouch} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg px-4 py-2`}>
                  Multi-Device
                </button>
                
                <button className={`${designSystem.touchOptimization.oneHandTouch} ${designSystem.touchOptimization.buttonTouchMedium} ${designSystem.touchOptimization.touchFeedback} bg-divino-500 text-white rounded-lg w-full`}>
                  One-Hand Friendly
                </button>
              </div>
            </div>
          </section>

          {/* Usage Examples */}
          <section>
            <h2 className={designSystem.heading.h2}>9. Usage Examples</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className={designSystem.heading.h4}>Implementation</h3>
              <pre className="text-sm bg-white p-4 rounded-lg mt-2 overflow-x-auto">
{`// Import design system
import { designSystem } from '../../styles/components';

// Touch-optimized button
<button className={\`\${designSystem.touchOptimization.buttonTouchLarge} \${designSystem.touchOptimization.touchFeedback}\`}>
  Touch Button
</button>

// Touch-optimized form input
<input className={\`\${designSystem.touchOptimization.inputTouch} \${designSystem.touchOptimization.touchA11y}\`} />

// Touch-optimized navigation
<nav className={\`\${designSystem.touchOptimization.navTouch}\`}>
  Navigation Item
</nav>

// Gesture area
<div className={\`\${designSystem.touchOptimization.gestureArea} \${designSystem.touchOptimization.gestureSwipe}\`}>
  Swipeable Content
</div>
`}
              </pre>
            </div>
          </section>

          {/* Accessibility Notice */}
          <section>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className={`${designSystem.heading.h4} text-blue-800`}>♿ Accessibility Guidelines</h3>
              <div className="text-blue-700 space-y-2">
                <p>• <strong>Minimum touch targets:</strong> 44×44px (iOS) / 48×48px (Android)</p>
                <p>• <strong>Spacing:</strong> 8px minimum between adjacent touch targets</p>
                <p>• <strong>Feedback:</strong> Visual and haptic feedback for all touch interactions</p>
                <p>• <strong>Focus states:</strong> Keyboard navigation support with visible focus indicators</p>
                <p>• <strong>Motion sensitivity:</strong> Respect reduced motion preferences</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export { TouchOptimizationExamples }; 