import React, { useState } from 'react';
import { designSystem } from '../../styles/components';
import { 
  SkeletonExamples, 
  MicroInteractionExamples, 
  ProgressIndicatorExamples, 
  TouchOptimizationExamples,
  ResponsivePatternExamples 
} from './index';

/**
 * DesignSystemDocs Component
 * 
 * Comprehensive interactive documentation for the É Divino design system.
 * Showcases all components, patterns, and design tokens with live examples.
 */

interface NavigationItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'foundations' | 'components' | 'patterns' | 'examples';
}

const DesignSystemDocs: React.FC = () => {
  const [activeSection, setActiveSection] = useState('overview');
  const [searchTerm, setSearchTerm] = useState('');

  const navigationItems: NavigationItem[] = [
    // Foundations
    { id: 'overview', title: 'Overview', description: 'Design system introduction and principles', icon: '🏠', category: 'foundations' },
    { id: 'colors', title: 'Colors', description: 'Brand colors, semantic colors, and color usage', icon: '🎨', category: 'foundations' },
    { id: 'typography', title: 'Typography', description: 'Font scales, hierarchy, and text styles', icon: '📝', category: 'foundations' },
    { id: 'spacing', title: 'Spacing', description: 'Spacing system and layout principles', icon: '📏', category: 'foundations' },
    { id: 'breakpoints', title: 'Breakpoints', description: 'Responsive breakpoints and device targeting', icon: '📱', category: 'foundations' },
    
    // Components
    { id: 'buttons', title: 'Buttons', description: 'Button variants, states, and usage', icon: '🔘', category: 'components' },
    { id: 'inputs', title: 'Form Inputs', description: 'Input fields, selects, and form elements', icon: '📝', category: 'components' },
    { id: 'cards', title: 'Cards', description: 'Card layouts and content containers', icon: '🃏', category: 'components' },
    { id: 'navigation', title: 'Navigation', description: 'Navigation components and patterns', icon: '🧭', category: 'components' },
    { id: 'badges', title: 'Badges & Status', description: 'Status badges and indicators', icon: '🏷️', category: 'components' },
    { id: 'modals', title: 'Modals & Dialogs', description: 'Modal components and overlays', icon: '🪟', category: 'components' },
    
    // Patterns
    { id: 'responsive', title: 'Responsive Patterns', description: 'Mobile-first responsive design patterns', icon: '📐', category: 'patterns' },
    { id: 'touch', title: 'Touch Optimization', description: 'Touch-friendly interaction patterns', icon: '👆', category: 'patterns' },
    { id: 'micro-interactions', title: 'Micro-Interactions', description: 'Animation and interaction feedback', icon: '✨', category: 'patterns' },
    { id: 'progress', title: 'Progress Indicators', description: 'Loading states and progress feedback', icon: '📊', category: 'patterns' },
    { id: 'skeleton', title: 'Skeleton Loading', description: 'Content loading placeholders', icon: '⏳', category: 'patterns' },
    
    // Examples
    { id: 'dashboard', title: 'Dashboard Layout', description: 'Complete dashboard examples', icon: '📋', category: 'examples' },
    { id: 'forms', title: 'Form Examples', description: 'Complete form implementations', icon: '📄', category: 'examples' },
    { id: 'landing', title: 'Landing Pages', description: 'Landing page components and layouts', icon: '🎯', category: 'examples' }
  ];

  const filteredItems = navigationItems.filter(item =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categorizedItems = {
    foundations: filteredItems.filter(item => item.category === 'foundations'),
    components: filteredItems.filter(item => item.category === 'components'),
    patterns: filteredItems.filter(item => item.category === 'patterns'),
    examples: filteredItems.filter(item => item.category === 'examples')
  };

  const renderOverview = () => (
    <div className={designSystem.responsive.containerFixed}>
      <div className={designSystem.responsive.spacingSection}>
        {/* Hero Section */}
        <div className={`${designSystem.responsive.contentCentered} ${designSystem.responsive.paddingHero}`}>
          <div className="text-center">
            <h1 className={designSystem.responsive.textHero}>
              É Divino Design System
            </h1>
            <p className={`${designSystem.responsive.textBody} max-w-3xl mx-auto mt-6`}>
              A comprehensive design system built for social impact investment platforms. 
              Featuring mobile-first responsive design, accessibility standards, and 
              beautiful micro-interactions that enhance user experience.
            </p>
            <div className={`${designSystem.responsive.flexCenter} mt-8 gap-4`}>
              <button 
                onClick={() => setActiveSection('buttons')}
                className={designSystem.button.primary}
              >
                Explore Components
              </button>
              <button 
                onClick={() => setActiveSection('responsive')}
                className={designSystem.button.secondary}
              >
                View Patterns
              </button>
            </div>
          </div>
        </div>

        {/* Key Features */}
        <div className={designSystem.responsive.gridFeatures}>
          <div className={`${designSystem.responsive.contentCentered} ${designSystem.responsive.paddingCard} bg-white rounded-xl border border-divino-500/20`}>
            <div className="text-4xl mb-4">🎨</div>
            <h3 className={designSystem.heading.h4}>Brand Consistency</h3>
            <p className={designSystem.heading.body}>
              Unified brand colors, typography, and visual language across all components.
            </p>
          </div>
          
          <div className={`${designSystem.responsive.contentCentered} ${designSystem.responsive.paddingCard} bg-white rounded-xl border border-divino-500/20`}>
            <div className="text-4xl mb-4">📱</div>
            <h3 className={designSystem.heading.h4}>Mobile-First</h3>
            <p className={designSystem.heading.body}>
              Responsive design patterns that work perfectly on all devices and screen sizes.
            </p>
          </div>
          
          <div className={`${designSystem.responsive.contentCentered} ${designSystem.responsive.paddingCard} bg-white rounded-xl border border-divino-500/20`}>
            <div className="text-4xl mb-4">♿</div>
            <h3 className={designSystem.heading.h4}>Accessibility</h3>
            <p className={designSystem.heading.body}>
              WCAG compliant components with proper focus states and screen reader support.
            </p>
          </div>
        </div>

        {/* Design Principles */}
        <div className="bg-white rounded-xl border border-divino-500/20 p-8">
          <h2 className={designSystem.heading.h2}>Design Principles</h2>
          <div className={`${designSystem.responsive.gridTwoCol} mt-6`}>
            <div>
              <h3 className={designSystem.heading.h4}>🎯 Purpose-Driven</h3>
              <p className={designSystem.heading.body}>
                Every component serves the mission of enabling social impact investment with clarity and purpose.
              </p>
            </div>
            <div>
              <h3 className={designSystem.heading.h4}>🌍 Inclusive</h3>
              <p className={designSystem.heading.body}>
                Accessible design that works for all users, regardless of ability or device.
              </p>
            </div>
            <div>
              <h3 className={designSystem.heading.h4}>⚡ Performance</h3>
              <p className={designSystem.heading.body}>
                Optimized components with minimal bundle size and maximum performance.
              </p>
            </div>
            <div>
              <h3 className={designSystem.heading.h4}>🔧 Consistency</h3>
              <p className={designSystem.heading.body}>
                Predictable patterns and reusable components for efficient development.
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className={designSystem.responsive.gridStats}>
          <div className={`${designSystem.responsive.contentCentered} ${designSystem.responsive.paddingCard} bg-gradient-to-br from-divino-500 to-divino-600 text-white rounded-xl`}>
            <div className="text-3xl font-bold mb-2">300+</div>
            <div className="text-sm opacity-90">Design Patterns</div>
          </div>
          <div className={`${designSystem.responsive.contentCentered} ${designSystem.responsive.paddingCard} bg-gradient-to-br from-cyan-accent-500 to-cyan-600 text-white rounded-xl`}>
            <div className="text-3xl font-bold mb-2">50+</div>
            <div className="text-sm opacity-90">Components</div>
          </div>
          <div className={`${designSystem.responsive.contentCentered} ${designSystem.responsive.paddingCard} bg-gradient-to-br from-green-500 to-green-600 text-white rounded-xl`}>
            <div className="text-3xl font-bold mb-2">100%</div>
            <div className="text-sm opacity-90">Accessible</div>
          </div>
          <div className={`${designSystem.responsive.contentCentered} ${designSystem.responsive.paddingCard} bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl`}>
            <div className="text-3xl font-bold mb-2">7</div>
            <div className="text-sm opacity-90">Breakpoints</div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderColors = () => (
    <div className={designSystem.responsive.containerFixed}>
      <div className={designSystem.responsive.spacingSection}>
        <h1 className={designSystem.heading.h1}>Color System</h1>
        <p className={designSystem.heading.subtitle}>
          The É Divino color palette reflects trust, growth, and impact with professional blues and vibrant accents.
        </p>

        {/* Brand Colors */}
        <div className="bg-white rounded-xl border border-divino-500/20 p-8">
          <h2 className={designSystem.heading.h2}>Brand Colors</h2>
          <div className={designSystem.responsive.gridThreeCol}>
            <div className="text-center">
              <div className="w-full h-24 bg-divino-500 rounded-lg mb-4 border border-divino-600"></div>
              <h3 className={designSystem.heading.h4}>Divino Blue</h3>
              <p className="text-sm text-gray-600">#001b52</p>
              <p className="text-xs text-gray-500 mt-2">Primary brand color for headers, buttons, and key elements</p>
            </div>
            <div className="text-center">
              <div className="w-full h-24 bg-cyan-accent-500 rounded-lg mb-4 border border-cyan-600"></div>
              <h3 className={designSystem.heading.h4}>Cyan Accent</h3>
              <p className="text-sm text-gray-600">#00bfb2</p>
              <p className="text-xs text-gray-500 mt-2">Secondary accent for highlights and interactive elements</p>
            </div>
            <div className="text-center">
              <div className="w-full h-24 bg-divino-dark-blue rounded-lg mb-4 border border-gray-800"></div>
              <h3 className={designSystem.heading.h4}>Divino Dark</h3>
              <p className="text-sm text-gray-600">#001541</p>
              <p className="text-xs text-gray-500 mt-2">Dark variant for depth and contrast</p>
            </div>
          </div>
        </div>

        {/* Semantic Colors */}
        <div className="bg-white rounded-xl border border-divino-500/20 p-8">
          <h2 className={designSystem.heading.h2}>Semantic Colors</h2>
          <div className={designSystem.responsive.gridFourCol}>
            <div className="text-center">
              <div className="w-full h-16 bg-green-500 rounded-lg mb-3"></div>
              <h4 className={designSystem.heading.h5}>Success</h4>
              <p className="text-xs text-gray-500">Confirmations, approvals</p>
            </div>
            <div className="text-center">
              <div className="w-full h-16 bg-amber-500 rounded-lg mb-3"></div>
              <h4 className={designSystem.heading.h5}>Warning</h4>
              <p className="text-xs text-gray-500">Cautions, pending states</p>
            </div>
            <div className="text-center">
              <div className="w-full h-16 bg-red-500 rounded-lg mb-3"></div>
              <h4 className={designSystem.heading.h5}>Error</h4>
              <p className="text-xs text-gray-500">Errors, rejections</p>
            </div>
            <div className="text-center">
              <div className="w-full h-16 bg-blue-500 rounded-lg mb-3"></div>
              <h4 className={designSystem.heading.h5}>Info</h4>
              <p className="text-xs text-gray-500">Information, neutral states</p>
            </div>
          </div>
        </div>

        {/* Usage Guidelines */}
        <div className="bg-white rounded-xl border border-divino-500/20 p-8">
          <h2 className={designSystem.heading.h2}>Usage Guidelines</h2>
          <div className={designSystem.responsive.spacingNormal}>
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="text-green-800 font-semibold mb-2">✅ Do</h4>
              <ul className="text-green-700 text-sm space-y-1">
                <li>• Use Divino Blue for primary actions and navigation</li>
                <li>• Use Cyan Accent sparingly for highlights and CTAs</li>
                <li>• Maintain sufficient contrast ratios (4.5:1 minimum)</li>
                <li>• Use semantic colors consistently for their intended meaning</li>
              </ul>
            </div>
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <h4 className="text-red-800 font-semibold mb-2">❌ Don't</h4>
              <ul className="text-red-700 text-sm space-y-1">
                <li>• Use red for positive actions or green for negative actions</li>
                <li>• Create new color variants without design approval</li>
                <li>• Use more than 3 colors in a single component</li>
                <li>• Rely solely on color to convey important information</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderButtons = () => (
    <div className={designSystem.responsive.containerFixed}>
      <div className={designSystem.responsive.spacingSection}>
        <h1 className={designSystem.heading.h1}>Button Components</h1>
        <p className={designSystem.heading.subtitle}>
          Interactive button components with proper states, accessibility, and touch optimization.
        </p>

        {/* Button Variants */}
        <div className="bg-white rounded-xl border border-divino-500/20 p-8">
          <h2 className={designSystem.heading.h2}>Button Variants</h2>
          <div className={designSystem.responsive.spacingNormal}>
            <div>
              <h3 className={designSystem.heading.h4}>Primary Buttons</h3>
              <div className={`${designSystem.responsive.flexWrap} gap-4 mt-4`}>
                <button className={designSystem.button.primary}>Primary Action</button>
                <button className={designSystem.button.primary} disabled>Disabled State</button>
              </div>
              <pre className="text-sm bg-gray-100 p-3 rounded-lg mt-2 overflow-x-auto">
{`<button className={designSystem.button.primary}>
  Primary Action
</button>`}
              </pre>
            </div>

            <div>
              <h3 className={designSystem.heading.h4}>Secondary Buttons</h3>
              <div className={`${designSystem.responsive.flexWrap} gap-4 mt-4`}>
                <button className={designSystem.button.secondary}>Secondary Action</button>
                <button className={designSystem.button.tertiary}>Tertiary Action</button>
                <button className={designSystem.button.ghost}>Ghost Action</button>
              </div>
            </div>

            <div>
              <h3 className={designSystem.heading.h4}>Semantic Buttons</h3>
              <div className={`${designSystem.responsive.flexWrap} gap-4 mt-4`}>
                <button className={designSystem.button.success}>Success Action</button>
                <button className={designSystem.button.warning}>Warning Action</button>
                <button className={designSystem.button.danger}>Danger Action</button>
              </div>
            </div>

            <div>
              <h3 className={designSystem.heading.h4}>Size Variants</h3>
              <div className={`${designSystem.responsive.flexWrap} gap-4 mt-4 items-center`}>
                <button className={`${designSystem.button.primary} ${designSystem.button.small}`}>Small</button>
                <button className={designSystem.button.primary}>Regular</button>
                <button className={`${designSystem.button.primary} ${designSystem.button.large}`}>Large</button>
              </div>
            </div>
          </div>
        </div>

        {/* Button States */}
        <div className="bg-white rounded-xl border border-divino-500/20 p-8">
          <h2 className={designSystem.heading.h2}>Interactive States</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className={designSystem.heading.h4}>Hover States</h3>
              <p className={designSystem.heading.body}>
                Buttons scale slightly and enhance shadow on hover for clear feedback.
              </p>
              <button className={`${designSystem.button.primary} hover:scale-105 hover:shadow-lg transition-all duration-200`}>
                Hover Me
              </button>
            </div>
            <div>
              <h3 className={designSystem.heading.h4}>Focus States</h3>
              <p className={designSystem.heading.body}>
                Keyboard navigation is supported with visible focus rings.
              </p>
              <button className={designSystem.button.primary}>
                Tab to Focus
              </button>
            </div>
          </div>
        </div>

        {/* Accessibility */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className={`${designSystem.heading.h4} text-blue-800`}>♿ Accessibility Features</h3>
          <ul className="text-blue-700 text-sm space-y-2 mt-4">
            <li>• Minimum 44px touch targets for mobile accessibility</li>
            <li>• Proper color contrast ratios (4.5:1 for normal text, 3:1 for large text)</li>
            <li>• Keyboard navigation with visible focus indicators</li>
            <li>• Screen reader support with proper ARIA labels</li>
            <li>• Disabled states clearly communicated to assistive technology</li>
          </ul>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeSection) {
      case 'overview':
        return renderOverview();
      case 'colors':
        return renderColors();
      case 'buttons':
        return renderButtons();
      case 'responsive':
        return <ResponsivePatternExamples />;
      case 'touch':
        return <TouchOptimizationExamples />;
      case 'micro-interactions':
        return <MicroInteractionExamples />;
      case 'progress':
        return <ProgressIndicatorExamples />;
      case 'skeleton':
        return <SkeletonExamples />;
      default:
        return (
          <div className={`${designSystem.responsive.containerFixed} ${designSystem.responsive.contentCentered} py-20`}>
            <div className="text-center">
              <div className="text-6xl mb-4">🚧</div>
              <h2 className={designSystem.heading.h2}>Section Under Construction</h2>
              <p className={designSystem.heading.body}>
                This section is being developed. Check back soon for comprehensive documentation.
              </p>
              <button 
                onClick={() => setActiveSection('overview')}
                className={`${designSystem.button.primary} mt-6`}
              >
                Return to Overview
              </button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-divino-500/20 sticky top-0 z-40">
        <div className={`${designSystem.responsive.containerFixed} ${designSystem.responsive.paddingHeader}`}>
          <div className={designSystem.responsive.flexHeader}>
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-divino-500 to-cyan-accent-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">ÉD</span>
              </div>
              <div>
                <h1 className="text-lg font-bold text-divino-500">Design System</h1>
                <p className="text-xs text-divino-500/70">Interactive Documentation</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search documentation..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-64 px-4 py-2 border border-divino-500/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-divino-500/50 text-sm"
                />
                <div className="absolute right-3 top-2.5 text-gray-400">
                  🔍
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar Navigation */}
        <nav className="w-80 bg-white border-r border-divino-500/20 min-h-screen sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="p-6 space-y-8">
            {Object.entries(categorizedItems).map(([category, items]) => (
              <div key={category}>
                <h3 className="text-xs font-semibold text-divino-500/70 uppercase tracking-wider mb-3">
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </h3>
                <div className="space-y-1">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      className={`w-full text-left px-3 py-2 rounded-lg transition-all duration-200 ${
                        activeSection === item.id
                          ? 'bg-divino-500/10 text-divino-700 font-medium'
                          : 'text-gray-600 hover:bg-divino-500/5 hover:text-divino-600'
                      }`}
                    >
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{item.icon}</span>
                        <div className="flex-1 min-w-0">
                          <div className="text-sm font-medium">{item.title}</div>
                          <div className="text-xs text-gray-500 truncate">{item.description}</div>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-1 max-w-none">
          {renderContent()}
        </main>
      </div>

      {/* Footer */}
      <footer className="bg-divino-500 text-white py-8 mt-20">
        <div className={designSystem.responsive.containerFixed}>
          <div className={designSystem.responsive.flexFooter}>
            <div>
              <h3 className="font-semibold mb-2">É Divino Design System</h3>
              <p className="text-sm opacity-90">Building beautiful social impact experiences</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm opacity-75">Version 1.0.0</span>
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span className="text-sm opacity-75">Stable</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export { DesignSystemDocs }; 