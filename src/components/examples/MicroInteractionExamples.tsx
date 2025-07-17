import React, { useState } from 'react';
import { designSystem } from '../../styles/components';

/**
 * MicroInteractionExamples Component
 * 
 * Demonstrates all micro-interaction patterns available in the É Divino design system.
 * These subtle animations and feedback patterns enhance user experience by providing
 * immediate visual feedback for user actions.
 */
const MicroInteractionExamples: React.FC = () => {
  const [buttonStates, setButtonStates] = useState({
    success: false,
    error: false,
    loading: false,
  });

  const [inputValues, setInputValues] = useState({
    normal: '',
    error: '',
    success: '',
  });

  const handleButtonSuccess = () => {
    setButtonStates(prev => ({ ...prev, success: true }));
    setTimeout(() => setButtonStates(prev => ({ ...prev, success: false })), 1000);
  };

  const handleButtonError = () => {
    setButtonStates(prev => ({ ...prev, error: true }));
    setTimeout(() => setButtonStates(prev => ({ ...prev, error: false })), 1000);
  };

  const iconExamples = [
    { name: 'Spin', class: designSystem.microInteractions.iconSpin, icon: '⚙️' },
    { name: 'Bounce', class: designSystem.microInteractions.iconBounce, icon: '🏀' },
    { name: 'Float', class: designSystem.microInteractions.iconFloat, icon: '🎈' },
    { name: 'Glow', class: designSystem.microInteractions.iconGlow, icon: '✨' },
    { name: 'Scale', class: designSystem.microInteractions.iconScale, icon: '🔍' },
    { name: 'Rotate', class: designSystem.microInteractions.iconRotate, icon: '🔄' },
    { name: 'Pulse', class: designSystem.microInteractions.iconPulse, icon: '💓' },
    { name: 'Shake', class: designSystem.microInteractions.iconShake, icon: '📳' },
  ];

  const textExamples = [
    { name: 'Highlight', class: designSystem.microInteractions.textHighlight, text: 'Hover for highlight' },
    { name: 'Glow', class: designSystem.microInteractions.textGlow, text: 'Hover for glow' },
    { name: 'Scale', class: designSystem.microInteractions.textScale, text: 'Hover to scale' },
    { name: 'Underline', class: designSystem.microInteractions.textUnderline, text: 'Hover for underline' },
    { name: 'Fade', class: designSystem.microInteractions.textFade, text: 'Hover to fade' },
    { name: 'Bright', class: designSystem.microInteractions.textBright, text: 'Hover to brighten' },
    { name: 'Slide', class: designSystem.microInteractions.textSlide, text: 'Hover to slide' },
  ];

  return (
    <div className={`${designSystem.container} py-8`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className={designSystem.heading.h1}>
            Micro-Interaction Examples
          </h1>
          <p className={designSystem.heading.subtitle}>
            Comprehensive demonstration of micro-interaction patterns in the É Divino design system
          </p>
        </div>

        <div className="space-y-12">
          
          {/* Button Interactions */}
          <section>
            <h2 className={designSystem.heading.h2}>1. Button Interactions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              <div className="space-y-4">
                <h3 className={designSystem.heading.h4}>Hover Effects</h3>
                <button className={`px-4 py-2 bg-divino-500 text-white rounded-lg ${designSystem.microInteractions.buttonHover}`}>
                  Hover Scale
                </button>
                <button className={`px-4 py-2 bg-divino-500 text-white rounded-lg ${designSystem.microInteractions.buttonGlow}`}>
                  Hover Glow
                </button>
                <button className={`px-4 py-2 bg-divino-500 text-white rounded-lg ${designSystem.microInteractions.buttonBounce}`}>
                  Hover Bounce
                </button>
              </div>
              
              <div className="space-y-4">
                <h3 className={designSystem.heading.h4}>Click Effects</h3>
                <button className={`px-4 py-2 bg-divino-500 text-white rounded-lg ${designSystem.microInteractions.buttonClick}`}>
                  Click Scale Down
                </button>
                <button className={`px-4 py-2 bg-divino-500 text-white rounded-lg ${designSystem.microInteractions.buttonPulse}`}>
                  Pulse Effect
                </button>
                <button className={`px-4 py-2 bg-divino-500 text-white rounded-lg ${designSystem.microInteractions.rippleEffect}`}>
                  Ripple Effect
                </button>
              </div>
              
              <div className="space-y-4">
                <h3 className={designSystem.heading.h4}>State Feedback</h3>
                <button 
                  onClick={handleButtonSuccess}
                  className={`px-4 py-2 bg-divino-500 text-white rounded-lg transition-all duration-200 ${
                    buttonStates.success ? designSystem.microInteractions.buttonSuccess : ''
                  }`}
                >
                  Success State
                </button>
                <button 
                  onClick={handleButtonError}
                  className={`px-4 py-2 bg-divino-500 text-white rounded-lg transition-all duration-200 ${
                    buttonStates.error ? designSystem.microInteractions.buttonError : ''
                  }`}
                >
                  Error State
                </button>
              </div>
              
              <div className="space-y-4">
                <h3 className={designSystem.heading.h4}>Focus States</h3>
                <button className={`px-4 py-2 bg-divino-500 text-white rounded-lg ${designSystem.microInteractions.buttonFocus}`}>
                  Focus Ring
                </button>
                <button className={`px-4 py-2 bg-divino-500 text-white rounded-lg ${designSystem.microInteractions.focusVisible}`}>
                  Focus Visible
                </button>
              </div>
            </div>
          </section>

          {/* Card Interactions */}
          <section>
            <h2 className={designSystem.heading.h2}>2. Card Interactions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              <div className={`p-6 bg-white rounded-xl border border-gray-200 ${designSystem.microInteractions.cardHover}`}>
                <h3 className="font-semibold text-divino-500 mb-2">Scale & Shadow</h3>
                <p className="text-gray-600">Hover for scale and shadow effect</p>
              </div>
              
              <div className={`p-6 bg-white rounded-xl border border-gray-200 ${designSystem.microInteractions.cardFloat}`}>
                <h3 className="font-semibold text-divino-500 mb-2">Float Effect</h3>
                <p className="text-gray-600">Hover to float upward</p>
              </div>
              
              <div className={`p-6 bg-white rounded-xl border border-gray-200 ${designSystem.microInteractions.cardGlow}`}>
                <h3 className="font-semibold text-divino-500 mb-2">Glow Effect</h3>
                <p className="text-gray-600">Hover for glowing shadow</p>
              </div>
              
              <div className={`p-6 bg-white rounded-xl border border-gray-200 ${designSystem.microInteractions.cardTilt}`}>
                <h3 className="font-semibold text-divino-500 mb-2">Tilt Effect</h3>
                <p className="text-gray-600">Hover for slight rotation</p>
              </div>
              
              <div className={`p-6 bg-white rounded-xl border border-gray-200 ${designSystem.microInteractions.cardPulse}`}>
                <h3 className="font-semibold text-divino-500 mb-2">Pulse Effect</h3>
                <p className="text-gray-600">Hover for pulse animation</p>
              </div>
              
              <div className={`p-6 bg-white rounded-xl border border-gray-200 ${designSystem.microInteractions.morphing}`}>
                <h3 className="font-semibold text-divino-500 mb-2">Morphing</h3>
                <p className="text-gray-600">Hover for shape transformation</p>
              </div>
            </div>
          </section>

          {/* Icon Interactions */}
          <section>
            <h2 className={designSystem.heading.h2}>3. Icon Interactions</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-6 mt-6">
              {iconExamples.map((example, index) => (
                <div key={index} className="text-center">
                  <div className={`text-4xl cursor-pointer mb-2 ${example.class}`}>
                    {example.icon}
                  </div>
                  <p className="text-sm text-gray-600">{example.name}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Text Interactions */}
          <section>
            <h2 className={designSystem.heading.h2}>4. Text Interactions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {textExamples.map((example, index) => (
                <div key={index} className="p-4 bg-white rounded-lg border border-gray-200">
                  <h4 className="font-semibold text-divino-500 mb-2">{example.name}</h4>
                  <p className={`cursor-pointer ${example.class}`}>
                    {example.text}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Input Interactions */}
          <section>
            <h2 className={designSystem.heading.h2}>5. Input Interactions</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="space-y-4">
                <h3 className={designSystem.heading.h4}>Normal State</h3>
                <input
                  type="text"
                  placeholder="Focus for interactions"
                  value={inputValues.normal}
                  onChange={(e) => setInputValues(prev => ({ ...prev, normal: e.target.value }))}
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg ${designSystem.microInteractions.inputFocus} ${designSystem.microInteractions.inputGlow}`}
                />
                <input
                  type="text"
                  placeholder="Float on focus"
                  className={`w-full px-4 py-3 border border-gray-300 rounded-lg ${designSystem.microInteractions.inputFocus} ${designSystem.microInteractions.inputFloat}`}
                />
              </div>
              
              <div className="space-y-4">
                <h3 className={designSystem.heading.h4}>Error State</h3>
                <input
                  type="text"
                  placeholder="Error state input"
                  value={inputValues.error}
                  onChange={(e) => setInputValues(prev => ({ ...prev, error: e.target.value }))}
                  className={`w-full px-4 py-3 rounded-lg ${designSystem.microInteractions.inputError}`}
                />
                <div className={designSystem.microInteractions.stateError}>
                  ❌ Error message with shake animation
                </div>
              </div>
              
              <div className="space-y-4">
                <h3 className={designSystem.heading.h4}>Success State</h3>
                <input
                  type="text"
                  placeholder="Success state input"
                  value={inputValues.success}
                  onChange={(e) => setInputValues(prev => ({ ...prev, success: e.target.value }))}
                  className={`w-full px-4 py-3 rounded-lg ${designSystem.microInteractions.inputSuccess}`}
                />
                <div className={designSystem.microInteractions.stateSuccess}>
                  ✅ Success message with fade-in
                </div>
              </div>
            </div>
          </section>

          {/* Border Interactions */}
          <section>
            <h2 className={designSystem.heading.h2}>6. Border Interactions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              <div className={`p-6 bg-white rounded-lg border border-gray-300 ${designSystem.microInteractions.borderGlow}`}>
                <h3 className="font-semibold text-divino-500 mb-2">Border Glow</h3>
                <p className="text-gray-600">Hover for glowing border</p>
              </div>
              
              <div className={`p-6 bg-white rounded-lg border border-gray-300 ${designSystem.microInteractions.borderPulse}`}>
                <h3 className="font-semibold text-divino-500 mb-2">Border Pulse</h3>
                <p className="text-gray-600">Hover for pulse border</p>
              </div>
              
              <div className={`p-6 bg-white rounded-lg border border-gray-300 ${designSystem.microInteractions.borderSlide}`}>
                <h3 className="font-semibold text-divino-500 mb-2">Border Slide</h3>
                <p className="text-gray-600">Hover for sliding border</p>
              </div>
            </div>
          </section>

          {/* Navigation Interactions */}
          <section>
            <h2 className={designSystem.heading.h2}>7. Navigation Interactions</h2>
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <nav className="space-y-2">
                <a href="#" className={`block px-4 py-2 rounded-lg ${designSystem.microInteractions.navHover}`}>
                  Home - Hover Effect
                </a>
                <a href="#" className={`block px-4 py-2 rounded-lg ${designSystem.microInteractions.navActive}`}>
                  Active Page - Current
                </a>
                <a href="#" className={`block px-4 py-2 rounded-lg ${designSystem.microInteractions.navSlide}`}>
                  Projects - Slide Effect
                </a>
                <a href="#" className={`block px-4 py-2 rounded-lg ${designSystem.microInteractions.navGlow}`}>
                  About - Glow Effect
                </a>
              </nav>
            </div>
          </section>

          {/* List Interactions */}
          <section>
            <h2 className={designSystem.heading.h2}>8. List Interactions</h2>
            <div className="space-y-3">
              {[
                'Project Alpha - Hover for background highlight',
                'Project Beta - Hover for border glow',
                'Project Gamma - Hover for slide effect',
                'Project Delta - Hover for shadow glow',
              ].map((item, index) => (
                <div 
                  key={index}
                  className={`p-4 bg-white rounded-lg border border-gray-200 cursor-pointer ${
                    index === 0 ? designSystem.microInteractions.listItemHover :
                    index === 1 ? designSystem.microInteractions.borderGlow :
                    index === 2 ? designSystem.microInteractions.listItemSlide :
                    designSystem.microInteractions.listItemGlow
                  }`}
                >
                  <h4 className="font-semibold text-divino-500">{item.split(' - ')[0]}</h4>
                  <p className="text-gray-600 text-sm">{item.split(' - ')[1]}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Badge and Image Interactions */}
          <section>
            <h2 className={designSystem.heading.h2}>9. Badge & Image Interactions</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className={designSystem.heading.h4}>Badge Interactions</h3>
                <div className="flex flex-wrap gap-3 mt-4">
                  <span className={`px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm ${designSystem.microInteractions.badgeHover}`}>
                    Hover Scale
                  </span>
                  <span className={`px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm ${designSystem.microInteractions.badgeGlow}`}>
                    Hover Glow
                  </span>
                  <span className={`px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm ${designSystem.microInteractions.badgePulse}`}>
                    Pulse Effect
                  </span>
                </div>
              </div>
              
              <div>
                <h3 className={designSystem.heading.h4}>Image Interactions</h3>
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className={`w-full h-24 bg-gradient-to-br from-divino-500 to-cyan-accent-500 rounded-lg ${designSystem.microInteractions.imageHover}`}>
                    <div className="h-full flex items-center justify-center text-white font-medium">
                      Hover Scale
                    </div>
                  </div>
                  <div className={`w-full h-24 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg ${designSystem.microInteractions.imageFloat}`}>
                    <div className="h-full flex items-center justify-center text-white font-medium">
                      Float Effect
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Loading Interactions */}
          <section>
            <h2 className={designSystem.heading.h2}>10. Loading States</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
              <div className="text-center">
                <div className={`w-8 h-8 bg-divino-500 rounded-full mx-auto mb-2 ${designSystem.microInteractions.loadingPulse}`}></div>
                <p className="text-sm text-gray-600">Pulse Loading</p>
              </div>
              <div className="text-center">
                <div className={`w-8 h-8 bg-divino-500 rounded-full mx-auto mb-2 ${designSystem.microInteractions.loadingBounce}`}></div>
                <p className="text-sm text-gray-600">Bounce Loading</p>
              </div>
              <div className="text-center">
                <div className={`w-8 h-8 bg-divino-500 rounded-full mx-auto mb-2 ${designSystem.microInteractions.loadingFloat}`}></div>
                <p className="text-sm text-gray-600">Float Loading</p>
              </div>
            </div>
          </section>

          {/* Accessibility Features */}
          <section>
            <h2 className={designSystem.heading.h2}>11. Accessibility Features</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className={designSystem.heading.h4}>Reduced Motion</h3>
                  <p className="text-gray-600 mb-4">
                    All animations respect <code>prefers-reduced-motion</code> settings.
                  </p>
                  <button className={`px-4 py-2 bg-divino-500 text-white rounded-lg ${designSystem.microInteractions.reducedMotion} ${designSystem.microInteractions.buttonHover}`}>
                    Respects Motion Preferences
                  </button>
                </div>
                
                <div>
                  <h3 className={designSystem.heading.h4}>Focus Visible</h3>
                  <p className="text-gray-600 mb-4">
                    Enhanced focus indicators for keyboard navigation.
                  </p>
                  <button className={`px-4 py-2 bg-divino-500 text-white rounded-lg ${designSystem.microInteractions.focusVisible}`}>
                    Tab to Focus
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Performance Notes */}
          <section>
            <h2 className={designSystem.heading.h2}>12. Performance Optimization</h2>
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h3 className={designSystem.heading.h4}>GPU Acceleration</h3>
                  <div className={`p-4 bg-gray-50 rounded-lg ${designSystem.microInteractions.gpu} ${designSystem.microInteractions.cardFloat}`}>
                    <p className="text-sm text-gray-600">
                      Uses <code>transform-gpu</code> for smooth animations
                    </p>
                  </div>
                </div>
                
                <div>
                  <h3 className={designSystem.heading.h4}>Will Change</h3>
                  <div className={`p-4 bg-gray-50 rounded-lg ${designSystem.microInteractions.willChange} ${designSystem.microInteractions.cardHover}`}>
                    <p className="text-sm text-gray-600">
                      Optimized with <code>will-change</code> property
                    </p>
                  </div>
                </div>
                
                <div>
                  <h3 className={designSystem.heading.h4}>Containment</h3>
                  <div className={`p-4 bg-gray-50 rounded-lg ${designSystem.microInteractions.contain} ${designSystem.microInteractions.cardGlow}`}>
                    <p className="text-sm text-gray-600">
                      Layout containment for better performance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Usage Code Examples */}
          <section>
            <h2 className={designSystem.heading.h2}>13. Usage Examples</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className={designSystem.heading.h4}>Implementation</h3>
              <pre className="text-sm bg-white p-4 rounded-lg mt-2 overflow-x-auto">
{`// Import design system
import { designSystem } from '../../styles/components';

// Button with hover and click effects
<button className={\`\${designSystem.microInteractions.buttonHover} \${designSystem.microInteractions.buttonClick}\`}>
  Interactive Button
</button>

// Card with multiple interactions
<div className={\`\${designSystem.microInteractions.cardHover} \${designSystem.microInteractions.borderGlow}\`}>
  Interactive Card
</div>

// Icon with spin effect
<span className={\`\${designSystem.microInteractions.iconSpin}\`}>⚙️</span>

// Input with focus effects
<input className={\`\${designSystem.microInteractions.inputFocus} \${designSystem.microInteractions.inputGlow}\`} />
`}
              </pre>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export { MicroInteractionExamples }; 