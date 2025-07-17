import React, { useState } from 'react';
import { designSystem } from '../../styles/components';

/**
 * ComponentShowcase Component
 * 
 * Comprehensive showcase of all available UI components with live examples,
 * usage instructions, and interactive demonstrations.
 */

interface ComponentSection {
  id: string;
  title: string;
  description: string;
  category: 'basic' | 'form' | 'feedback' | 'navigation' | 'layout' | 'data';
}

const ComponentShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState('buttons');
  const [progress, setProgress] = useState(65);

  const sections: ComponentSection[] = [
    { id: 'buttons', title: 'Buttons', description: 'Interactive button components', category: 'basic' },
    { id: 'forms', title: 'Form Controls', description: 'Input fields and form elements', category: 'form' },
    { id: 'cards', title: 'Cards', description: 'Content containers and layouts', category: 'layout' },
    { id: 'badges', title: 'Badges & Labels', description: 'Status indicators and tags', category: 'feedback' },
    { id: 'alerts', title: 'Alerts', description: 'Messages and notifications', category: 'feedback' },
    { id: 'modals', title: 'Modals', description: 'Dialog boxes and overlays', category: 'feedback' },
    { id: 'navigation', title: 'Navigation', description: 'Tabs, breadcrumbs, and menus', category: 'navigation' },
    { id: 'tables', title: 'Tables', description: 'Data display and organization', category: 'data' },
    { id: 'loading', title: 'Loading States', description: 'Progress indicators and loaders', category: 'feedback' },
    { id: 'skeleton', title: 'Skeleton Loading', description: 'Content placeholders', category: 'feedback' }
  ];

  const renderButtons = () => (
    <div className={designSystem.responsive.spacingSection}>
      <h2 className={designSystem.heading.h2}>Button Components</h2>
      <p className={designSystem.heading.body}>
        Interactive buttons with various styles, sizes, and states for different use cases.
      </p>

      <div className="space-y-8">
        {/* Primary Buttons */}
        <div className="bg-white rounded-xl border border-divino-500/20 p-6">
          <h3 className={designSystem.heading.h3}>Primary Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
              <h4 className={designSystem.heading.h4}>Standard Buttons</h4>
              <div className={`${designSystem.responsive.flexWrap} gap-4 mt-3`}>
                <button className={designSystem.button.primary}>Primary</button>
                <button className={designSystem.button.secondary}>Secondary</button>
                <button className={designSystem.button.tertiary}>Tertiary</button>
                <button className={designSystem.button.ghost}>Ghost</button>
              </div>
            </div>
            <div>
              <h4 className={designSystem.heading.h4}>Semantic Buttons</h4>
              <div className={`${designSystem.responsive.flexWrap} gap-4 mt-3`}>
                <button className={designSystem.button.success}>Success</button>
                <button className={designSystem.button.warning}>Warning</button>
                <button className={designSystem.button.danger}>Danger</button>
                <button className={designSystem.button.accent}>Accent</button>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <h4 className={designSystem.heading.h4}>Button Sizes</h4>
            <div className={`${designSystem.responsive.flexWrap} gap-4 mt-3 items-center`}>
              <button className={`${designSystem.button.primary} ${designSystem.button.small}`}>Small</button>
              <button className={designSystem.button.primary}>Regular</button>
              <button className={`${designSystem.button.primary} ${designSystem.button.large}`}>Large</button>
            </div>
          </div>
        </div>

        {/* Usage Examples */}
        <div className="bg-gray-50 rounded-xl border border-gray-200 p-6">
          <h3 className={designSystem.heading.h3}>Usage Examples</h3>
          <div className="space-y-4 mt-4">
            <div className="bg-white p-4 rounded-lg border">
              <h4 className="font-semibold mb-2">Primary Action</h4>
              <p className="text-sm text-gray-600 mb-3">Use for the main action users should take</p>
              <button className={designSystem.button.primary}>Sign Up Now</button>
            </div>
            <div className="bg-white p-4 rounded-lg border">
              <h4 className="font-semibold mb-2">Action Group</h4>
              <p className="text-sm text-gray-600 mb-3">Combine primary and secondary actions</p>
              <div className="flex gap-3">
                <button className={designSystem.button.primary}>Save Changes</button>
                <button className={designSystem.button.secondary}>Cancel</button>
              </div>
            </div>
          </div>
        </div>

        {/* Code Examples */}
        <div className="bg-white rounded-xl border border-divino-500/20 p-6">
          <h3 className={designSystem.heading.h3}>Code Examples</h3>
          <div className="space-y-4 mt-4">
            <div>
              <h4 className={designSystem.heading.h4}>Basic Button</h4>
              <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`import { designSystem } from './styles/components';

<button className={designSystem.button.primary}>
  Primary Action
</button>`}
              </pre>
            </div>
            <div>
              <h4 className={designSystem.heading.h4}>Button with Size</h4>
              <pre className="bg-gray-100 p-4 rounded-lg text-sm overflow-x-auto">
{`<button className={\`\${designSystem.button.primary} \${designSystem.button.large}\`}>
  Large Button
</button>`}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderForms = () => (
    <div className={designSystem.responsive.spacingSection}>
      <h2 className={designSystem.heading.h2}>Form Controls</h2>
      <p className={designSystem.heading.body}>
        Input fields, selects, and form elements with proper validation and accessibility.
      </p>

      <div className="space-y-8">
        <div className="bg-white rounded-xl border border-divino-500/20 p-6">
          <h3 className={designSystem.heading.h3}>Input Fields</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
              <h4 className={designSystem.heading.h4}>Basic Inputs</h4>
              <div className="space-y-4 mt-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="your@email.com"
                    className={designSystem.input.base}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
                  <input 
                    type="password" 
                    placeholder="••••••••"
                    className={designSystem.input.base}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Large Input</label>
                  <input 
                    type="text" 
                    placeholder="Large sized input"
                    className={`${designSystem.input.base} ${designSystem.input.large}`}
                  />
                </div>
              </div>
            </div>
            <div>
              <h4 className={designSystem.heading.h4}>Input States</h4>
              <div className="space-y-4 mt-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Success State</label>
                  <input 
                    type="text" 
                    placeholder="Valid input"
                    className={designSystem.input.success}
                    defaultValue="Valid email address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Error State</label>
                  <input 
                    type="text" 
                    placeholder="Invalid input"
                    className={designSystem.input.error}
                    defaultValue="invalid-email"
                  />
                  <p className="text-sm text-red-600 mt-1">Please enter a valid email address</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Disabled State</label>
                  <input 
                    type="text" 
                    placeholder="Disabled input"
                    className={`${designSystem.input.base} opacity-50 cursor-not-allowed`}
                    disabled
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-divino-500/20 p-6">
          <h3 className={designSystem.heading.h3}>Select and Textarea</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
              <h4 className={designSystem.heading.h4}>Select Dropdown</h4>
              <div className="space-y-4 mt-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
                  <select className={designSystem.input.base}>
                    <option value="">Select a country</option>
                    <option value="br">Brazil</option>
                    <option value="us">United States</option>
                    <option value="ca">Canada</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select className={`${designSystem.input.base} ${designSystem.input.large}`}>
                    <option value="">Select category</option>
                    <option value="tech">Technology</option>
                    <option value="health">Health</option>
                    <option value="education">Education</option>
                  </select>
                </div>
              </div>
            </div>
            <div>
              <h4 className={designSystem.heading.h4}>Textarea</h4>
              <div className="space-y-4 mt-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  <textarea 
                    placeholder="Enter your description here..."
                    className={designSystem.input.base}
                    rows={4}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Large Textarea</label>
                  <textarea 
                    placeholder="Large textarea for longer content..."
                    className={`${designSystem.input.base} ${designSystem.input.large}`}
                    rows={3}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCards = () => (
    <div className={designSystem.responsive.spacingSection}>
      <h2 className={designSystem.heading.h2}>Card Components</h2>
      <p className={designSystem.heading.body}>
        Flexible content containers with different styles and interactive states.
      </p>

      <div className="space-y-8">
        <div className="bg-white rounded-xl border border-divino-500/20 p-6">
          <h3 className={designSystem.heading.h3}>Card Variants</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            <div className={designSystem.card.base}>
              <h4 className={designSystem.heading.h4}>Basic Card</h4>
              <p className={designSystem.heading.body}>
                Simple card with basic styling and content layout.
              </p>
              <div className="mt-4">
                <button className={designSystem.button.primary}>Action</button>
              </div>
            </div>
            
            <div className={designSystem.card.elevated}>
              <h4 className={designSystem.heading.h4}>Elevated Card</h4>
              <p className={designSystem.heading.body}>
                Card with enhanced shadow and elevation effect.
              </p>
              <div className="mt-4">
                <button className={designSystem.button.secondary}>Action</button>
              </div>
            </div>
            
            <div className={designSystem.card.interactive}>
              <h4 className={designSystem.heading.h4}>Interactive Card</h4>
              <p className={designSystem.heading.body}>
                Clickable card with hover and focus states.
              </p>
              <div className="mt-4">
                <button className={designSystem.button.tertiary}>Action</button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-divino-500/20 p-6">
          <h3 className={designSystem.heading.h3}>Card with Content</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div className={designSystem.card.base}>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-divino-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold">ÉD</span>
                </div>
                <div>
                  <h4 className={designSystem.heading.h4}>Project Card</h4>
                  <p className="text-sm text-gray-600">Social Impact Investment</p>
                </div>
              </div>
              <p className={designSystem.heading.body}>
                This project focuses on sustainable development goals and creating positive social impact.
              </p>
              <div className="mt-4 flex items-center justify-between">
                <div className="flex space-x-2">
                  <span className={designSystem.badge.success}>Active</span>
                  <span className={designSystem.badge.info}>Education</span>
                </div>
                <button className={designSystem.button.primary}>View Details</button>
              </div>
            </div>
            
            <div className={designSystem.card.elevated}>
              <div className="text-center mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-accent-500 to-cyan-600 rounded-full mx-auto mb-3 flex items-center justify-center">
                  <span className="text-white text-xl font-bold">💡</span>
                </div>
                <h4 className={designSystem.heading.h4}>Innovation Hub</h4>
                <p className="text-sm text-gray-600">Technology Solutions</p>
              </div>
              <p className={designSystem.heading.body}>
                Developing innovative solutions for social challenges through technology.
              </p>
              <div className="mt-4 text-center">
                <button className={designSystem.button.secondary}>Learn More</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderBadges = () => (
    <div className={designSystem.responsive.spacingSection}>
      <h2 className={designSystem.heading.h2}>Badges & Labels</h2>
      <p className={designSystem.heading.body}>
        Status indicators, tags, and labels for categorizing and highlighting content.
      </p>

      <div className="space-y-8">
        <div className="bg-white rounded-xl border border-divino-500/20 p-6">
          <h3 className={designSystem.heading.h3}>Status Badges</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
              <h4 className={designSystem.heading.h4}>Semantic Badges</h4>
              <div className={`${designSystem.responsive.flexWrap} gap-3 mt-3`}>
                <span className={designSystem.badge.success}>Success</span>
                <span className={designSystem.badge.warning}>Warning</span>
                <span className={designSystem.badge.error}>Error</span>
                <span className={designSystem.badge.info}>Info</span>
              </div>
            </div>
            <div>
              <h4 className={designSystem.heading.h4}>Status Indicators</h4>
              <div className={`${designSystem.responsive.flexWrap} gap-3 mt-3`}>
                <span className={designSystem.badge.success}>Active</span>
                <span className={designSystem.badge.warning}>Pending</span>
                <span className={designSystem.badge.error}>Rejected</span>
                <span className={designSystem.badge.info}>Draft</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-divino-500/20 p-6">
          <h3 className={designSystem.heading.h3}>Category Tags</h3>
          <div className="space-y-4 mt-4">
            <div>
              <h4 className={designSystem.heading.h4}>Project Categories</h4>
              <div className={`${designSystem.responsive.flexWrap} gap-2 mt-3`}>
                <span className={designSystem.badge.secondary}>Education</span>
                <span className={designSystem.badge.secondary}>Health</span>
                <span className={designSystem.badge.secondary}>Environment</span>
                <span className={designSystem.badge.secondary}>Technology</span>
                <span className={designSystem.badge.secondary}>Social Impact</span>
              </div>
            </div>
            <div>
              <h4 className={designSystem.heading.h4}>SDG Tags</h4>
              <div className={`${designSystem.responsive.flexWrap} gap-2 mt-3`}>
                <span className={designSystem.badge.primary}>SDG 1</span>
                <span className={designSystem.badge.primary}>SDG 4</span>
                <span className={designSystem.badge.primary}>SDG 8</span>
                <span className={designSystem.badge.primary}>SDG 17</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLoading = () => (
    <div className={designSystem.responsive.spacingSection}>
      <h2 className={designSystem.heading.h2}>Loading States</h2>
      <p className={designSystem.heading.body}>
        Progress indicators, spinners, and loading animations for better user experience.
      </p>

      <div className="space-y-8">
        <div className="bg-white rounded-xl border border-divino-500/20 p-6">
          <h3 className={designSystem.heading.h3}>Progress Indicators</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <div>
              <h4 className={designSystem.heading.h4}>Linear Progress</h4>
              <div className="space-y-4 mt-3">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Upload Progress</span>
                    <span className="text-sm text-gray-600">{progress}%</span>
                  </div>
                  <div className={designSystem.progressIndicators.barContainer}>
                    <div 
                      className={designSystem.progressIndicators.barFill}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <div>
                  <span className="text-sm font-medium mb-2 block">Striped Progress</span>
                  <div className={designSystem.progressIndicators.barStriped}>
                    <div 
                      className={designSystem.progressIndicators.barFill}
                      style={{ width: '45%' }}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h4 className={designSystem.heading.h4}>Circular Progress</h4>
              <div className="space-y-4 mt-3 text-center">
                <div className={`${designSystem.progressIndicators.circularContainer} ${designSystem.progressIndicators.circularMedium}`}>
                  <div className="w-8 h-8 border-4 border-divino-500/20 border-t-divino-500 rounded-full animate-spin"></div>
                </div>
                <div>
                  <span className="text-sm font-medium">Loading...</span>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <button 
              onClick={() => setProgress(Math.min(100, progress + 15))}
              className={designSystem.button.primary}
            >
              Increase Progress
            </button>
            <button 
              onClick={() => setProgress(Math.max(0, progress - 15))}
              className={`${designSystem.button.secondary} ml-3`}
            >
              Decrease Progress
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-divino-500/20 p-6">
          <h3 className={designSystem.heading.h3}>Loading Buttons</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
            <div className="text-center">
              <h4 className={designSystem.heading.h4}>Spinner Button</h4>
              <button className={`${designSystem.button.primary} flex items-center justify-center space-x-2`}>
                <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                <span>Loading...</span>
              </button>
            </div>
            <div className="text-center">
              <h4 className={designSystem.heading.h4}>Disabled Loading</h4>
              <button className={`${designSystem.button.primary} opacity-50 cursor-not-allowed`} disabled>
                Please wait...
              </button>
            </div>
            <div className="text-center">
              <h4 className={designSystem.heading.h4}>Success State</h4>
              <button className={designSystem.button.success}>
                ✓ Complete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeTab) {
      case 'buttons':
        return renderButtons();
      case 'forms':
        return renderForms();
      case 'cards':
        return renderCards();
      case 'badges':
        return renderBadges();
      case 'loading':
        return renderLoading();
      default:
        return (
          <div className={`${designSystem.responsive.containerFixed} ${designSystem.responsive.contentCentered} py-20`}>
            <div className="text-center">
              <div className="text-6xl mb-4">🚧</div>
              <h2 className={designSystem.heading.h2}>Component Under Development</h2>
              <p className={designSystem.heading.body}>
                This component section is being developed. Check back soon for comprehensive examples.
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className={designSystem.responsive.containerFixed}>
        {/* Header */}
        <div className={designSystem.responsive.paddingSection}>
          <div className="text-center">
            <h1 className={designSystem.heading.h1}>Component Showcase</h1>
            <p className={designSystem.heading.subtitle}>
              Explore all available UI components with live examples and code snippets.
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-white rounded-xl border border-divino-500/20 p-6 mb-8">
          <div className={designSystem.responsive.flexWrap}>
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => setActiveTab(section.id)}
                className={`px-4 py-2 rounded-lg transition-all duration-200 ${
                  activeTab === section.id
                    ? 'bg-divino-500 text-white font-medium'
                    : 'text-gray-600 hover:bg-divino-500/10 hover:text-divino-600'
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="min-h-[600px]">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export { ComponentShowcase }; 