import React, { useState } from 'react';
import { designSystem } from '../../styles/components';

/**
 * ResponsivePatternExamples Component
 * 
 * Demonstrates all responsive design patterns available in the É Divino design system.
 * These patterns ensure excellent cross-device compatibility and mobile-first design.
 */
const ResponsivePatternExamples: React.FC = () => {
  const [currentBreakpoint, setCurrentBreakpoint] = useState('unknown');

  // Detect current breakpoint (for demo purposes)
  React.useEffect(() => {
    const updateBreakpoint = () => {
      const width = window.innerWidth;
      if (width < 640) setCurrentBreakpoint('mobile');
      else if (width < 768) setCurrentBreakpoint('sm');
      else if (width < 1024) setCurrentBreakpoint('md');
      else if (width < 1280) setCurrentBreakpoint('lg');
      else if (width < 1536) setCurrentBreakpoint('xl');
      else setCurrentBreakpoint('2xl');
    };
    
    updateBreakpoint();
    window.addEventListener('resize', updateBreakpoint);
    return () => window.removeEventListener('resize', updateBreakpoint);
  }, []);

  const sampleContent = [
    { title: 'Project Alpha', description: 'Sustainable energy solution for rural communities', category: 'Energy', status: 'Active' },
    { title: 'Green Initiative', description: 'Environmental conservation program', category: 'Environment', status: 'Planning' },
    { title: 'Education Plus', description: 'Digital literacy program for underserved areas', category: 'Education', status: 'Completed' },
    { title: 'Health Connect', description: 'Telemedicine platform for remote healthcare', category: 'Healthcare', status: 'Active' },
    { title: 'Food Security', description: 'Community farming and nutrition program', category: 'Agriculture', status: 'Active' },
    { title: 'Clean Water', description: 'Water purification systems for developing regions', category: 'Water', status: 'Planning' },
  ];

  return (
    <div className={`${designSystem.container} py-8`}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className={designSystem.heading.h1}>
            Responsive Design Patterns
          </h1>
          <p className={designSystem.heading.subtitle}>
            Comprehensive demonstration of mobile-first responsive design patterns
          </p>
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg inline-block">
            <p className="text-sm text-blue-700">
              Current Breakpoint: <span className="font-semibold">{currentBreakpoint}</span>
            </p>
          </div>
        </div>

        <div className="space-y-12">
          
          {/* Container Patterns */}
          <section>
            <h2 className={designSystem.heading.h2}>1. Container Patterns</h2>
            <p className="text-gray-600 mb-6">
              Responsive containers that adapt to different screen sizes with proper padding and max-widths
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className={designSystem.heading.h3}>Container Types</h3>
                <div className="space-y-4">
                  <div className={`${designSystem.responsive.containerFluid} bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg py-4`}>
                    <p className="text-center text-gray-600">Fluid Container - Full width with responsive padding</p>
                  </div>
                  
                  <div className={`${designSystem.responsive.containerFixed} bg-blue-50 border-2 border-dashed border-blue-300 rounded-lg py-4`}>
                    <p className="text-center text-blue-600">Fixed Container - Max-width 7xl with responsive padding</p>
                  </div>
                  
                  <div className={`${designSystem.responsive.containerTight} bg-green-50 border-2 border-dashed border-green-300 rounded-lg py-4`}>
                    <p className="text-center text-green-600">Tight Container - Max-width 4xl for focused content</p>
                  </div>
                  
                  <div className={`${designSystem.responsive.containerContent} bg-purple-50 border-2 border-dashed border-purple-300 rounded-lg py-4`}>
                    <p className="text-center text-purple-600">Content Container - Max-width 3xl for reading content</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Grid Patterns */}
          <section>
            <h2 className={designSystem.heading.h2}>2. Grid Patterns</h2>
            <p className="text-gray-600 mb-6">
              Responsive CSS Grid layouts that adapt from mobile to desktop
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className={designSystem.heading.h3}>Auto-Responsive Grid</h3>
                <div className={designSystem.responsive.gridAuto}>
                  {sampleContent.slice(0, 6).map((item, index) => (
                    <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                      <h4 className="font-semibold text-divino-500 mb-2">{item.title}</h4>
                      <p className="text-sm text-gray-600 mb-3">{item.description}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-xs bg-gray-100 px-2 py-1 rounded">{item.category}</span>
                        <span className={`text-xs px-2 py-1 rounded ${
                          item.status === 'Active' ? 'bg-green-100 text-green-700' :
                          item.status === 'Planning' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-blue-100 text-blue-700'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Statistics Grid</h3>
                <div className={designSystem.responsive.gridStats}>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-divino-500">247</div>
                    <div className="text-sm text-gray-600">Active Projects</div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-divino-500">1.2M</div>
                    <div className="text-sm text-gray-600">People Impacted</div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-divino-500">89</div>
                    <div className="text-sm text-gray-600">Organizations</div>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-divino-500">$52M</div>
                    <div className="text-sm text-gray-600">Total Investment</div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Dashboard Grid</h3>
                <div className={designSystem.responsive.gridDashboard}>
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-semibold text-divino-500 mb-4">Recent Activity</h4>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                        <div className="text-sm">Project Alpha approved</div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                        <div className="text-sm">New investment received</div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                        <div className="text-sm">Review pending</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-semibold text-divino-500 mb-4">Investment Overview</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Total Invested</span>
                        <span className="text-sm font-medium">$1.2M</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Returns</span>
                        <span className="text-sm font-medium text-green-600">+12.5%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Active Projects</span>
                        <span className="text-sm font-medium">24</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-white border border-gray-200 rounded-lg p-6">
                    <h4 className="font-semibold text-divino-500 mb-4">Impact Metrics</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">People Reached</span>
                        <span className="text-sm font-medium">50,000</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">CO2 Reduced</span>
                        <span className="text-sm font-medium">2,500 tons</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Jobs Created</span>
                        <span className="text-sm font-medium">1,200</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Flexbox Patterns */}
          <section>
            <h2 className={designSystem.heading.h2}>3. Flexbox Patterns</h2>
            <p className="text-gray-600 mb-6">
              Responsive flexbox layouts that transform from stacked to side-by-side
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className={designSystem.heading.h3}>Stack to Row</h3>
                <div className={`${designSystem.responsive.flexRow} bg-gray-50 rounded-lg p-4`}>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 flex-1">
                    <h4 className="font-semibold text-divino-500">Content Block 1</h4>
                    <p className="text-sm text-gray-600 mt-2">This content stacks vertically on mobile and aligns horizontally on larger screens.</p>
                  </div>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 flex-1">
                    <h4 className="font-semibold text-divino-500">Content Block 2</h4>
                    <p className="text-sm text-gray-600 mt-2">Responsive flexbox automatically adjusts layout based on screen size.</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Hero Layout</h3>
                <div className={`${designSystem.responsive.flexHero} bg-gradient-to-r from-divino-500 to-divino-600 text-white rounded-lg p-8`}>
                  <div className="flex-1">
                    <h4 className="text-2xl font-bold mb-4">Transform Communities</h4>
                    <p className="text-lg mb-6">Join our mission to create sustainable impact through innovative social investment solutions.</p>
                    <button className="bg-white text-divino-500 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                      Get Started
                    </button>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <div className="w-48 h-48 bg-white/20 rounded-full flex items-center justify-center">
                      <span className="text-6xl">🌍</span>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Feature Layout</h3>
                <div className={`${designSystem.responsive.flexSidebar} bg-gray-50 rounded-lg p-6`}>
                  <div className="flex-1">
                    <h4 className="text-xl font-semibold text-divino-500 mb-4">Main Content</h4>
                    <p className="text-gray-600 mb-4">
                      This is the main content area that takes up most of the space on larger screens 
                      but stacks above the sidebar on mobile devices.
                    </p>
                    <p className="text-gray-600">
                      The responsive flexbox pattern ensures optimal reading experience across all devices 
                      by adapting the layout based on available screen space.
                    </p>
                  </div>
                  <div className="w-full lg:w-80 bg-white border border-gray-200 rounded-lg p-4">
                    <h5 className="font-semibold text-divino-500 mb-3">Sidebar</h5>
                    <div className="space-y-2">
                      <div className="text-sm text-gray-600">• Quick links</div>
                      <div className="text-sm text-gray-600">• Related content</div>
                      <div className="text-sm text-gray-600">• Additional info</div>
                      <div className="text-sm text-gray-600">• Call to action</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Typography Patterns */}
          <section>
            <h2 className={designSystem.heading.h2}>4. Typography Patterns</h2>
            <p className="text-gray-600 mb-6">
              Responsive typography that scales beautifully across all screen sizes
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className={designSystem.heading.h3}>Typography Scale</h3>
                <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
                  <div className={designSystem.responsive.textDisplay}>Display Text</div>
                  <div className={designSystem.responsive.textHero}>Hero Heading</div>
                  <div className={designSystem.responsive.textTitle}>Title Text</div>
                  <div className={designSystem.responsive.textSubtitle}>Subtitle Text</div>
                  <div className={designSystem.responsive.textHeading}>Heading Text</div>
                  <div className={designSystem.responsive.textSubheading}>Subheading Text</div>
                  <div className={designSystem.responsive.textBody}>
                    Body text that adapts its size based on screen dimensions for optimal readability. 
                    This text maintains proper line height and spacing across all devices.
                  </div>
                  <div className={designSystem.responsive.textSmall}>Small text for captions and footnotes</div>
                  <div className={designSystem.responsive.textCaption}>Caption text</div>
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Quote Example</h3>
                <div className="bg-gray-50 border-l-4 border-divino-500 p-6 rounded-r-lg">
                  <blockquote className={designSystem.responsive.textQuote}>
                    "Technology is only as good as the positive impact it creates in people's lives."
                  </blockquote>
                  <div className="mt-4 text-sm text-gray-600">— É Divino Platform Mission</div>
                </div>
              </div>
            </div>
          </section>

          {/* Spacing Patterns */}
          <section>
            <h2 className={designSystem.heading.h2}>5. Spacing Patterns</h2>
            <p className="text-gray-600 mb-6">
              Responsive spacing that provides appropriate white space on all screen sizes
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className={designSystem.heading.h3}>Spacing Examples</h3>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className={designSystem.responsive.spacingTight}>
                    <div className="bg-gray-100 p-3 rounded">Tight spacing item 1</div>
                    <div className="bg-gray-100 p-3 rounded">Tight spacing item 2</div>
                    <div className="bg-gray-100 p-3 rounded">Tight spacing item 3</div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Section Spacing</h3>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <div className={designSystem.responsive.spacingSection}>
                    <div className="bg-blue-50 p-4 rounded">Section 1</div>
                    <div className="bg-green-50 p-4 rounded">Section 2</div>
                    <div className="bg-purple-50 p-4 rounded">Section 3</div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Navigation Patterns */}
          <section>
            <h2 className={designSystem.heading.h2}>6. Navigation Patterns</h2>
            <p className="text-gray-600 mb-6">
              Responsive navigation that adapts from mobile stacked to desktop horizontal
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className={designSystem.heading.h3}>Responsive Navigation</h3>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <nav className={designSystem.responsive.navResponsive}>
                    <a href="#" className="text-divino-500 hover:text-divino-600 font-medium">Home</a>
                    <a href="#" className="text-gray-600 hover:text-divino-500">Projects</a>
                    <a href="#" className="text-gray-600 hover:text-divino-500">Companies</a>
                    <a href="#" className="text-gray-600 hover:text-divino-500">About</a>
                    <a href="#" className="text-gray-600 hover:text-divino-500">Contact</a>
                  </nav>
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Tab Navigation</h3>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <nav className={designSystem.responsive.navTabs}>
                    <button className="bg-divino-500 text-white px-4 py-2 rounded-lg font-medium">Overview</button>
                    <button className="text-gray-600 hover:text-divino-500 px-4 py-2 rounded-lg">Projects</button>
                    <button className="text-gray-600 hover:text-divino-500 px-4 py-2 rounded-lg">Impact</button>
                    <button className="text-gray-600 hover:text-divino-500 px-4 py-2 rounded-lg">Analytics</button>
                  </nav>
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Breadcrumb Navigation</h3>
                <div className="bg-white border border-gray-200 rounded-lg p-6">
                  <nav className={designSystem.responsive.navBreadcrumb}>
                    <a href="#" className="text-divino-500 hover:text-divino-600">Home</a>
                    <span className="text-gray-400">/</span>
                    <a href="#" className="text-divino-500 hover:text-divino-600">Projects</a>
                    <span className="text-gray-400">/</span>
                    <span className="text-gray-600">Current Project</span>
                  </nav>
                </div>
              </div>
            </div>
          </section>

          {/* Visibility Patterns */}
          <section>
            <h2 className={designSystem.heading.h2}>7. Visibility Patterns</h2>
            <p className="text-gray-600 mb-6">
              Responsive visibility controls to show/hide content based on screen size
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className={designSystem.heading.h3}>Device-Specific Content</h3>
                <div className="bg-white border border-gray-200 rounded-lg p-6 space-y-4">
                  <div className={`${designSystem.responsive.showMobile} bg-red-50 border border-red-200 rounded-lg p-4`}>
                    <p className="text-red-700">📱 This content only shows on mobile devices</p>
                  </div>
                  
                  <div className={`${designSystem.responsive.showTablet} bg-blue-50 border border-blue-200 rounded-lg p-4`}>
                    <p className="text-blue-700">📱 This content only shows on tablet devices</p>
                  </div>
                  
                  <div className={`${designSystem.responsive.showDesktop} bg-green-50 border border-green-200 rounded-lg p-4`}>
                    <p className="text-green-700">🖥️ This content only shows on desktop devices</p>
                  </div>
                  
                  <div className={`${designSystem.responsive.hideMobile} bg-purple-50 border border-purple-200 rounded-lg p-4`}>
                    <p className="text-purple-700">📱 This content is hidden on mobile devices</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Media Patterns */}
          <section>
            <h2 className={designSystem.heading.h2}>8. Media Patterns</h2>
            <p className="text-gray-600 mb-6">
              Responsive media handling with proper aspect ratios and scaling
            </p>
            
            <div className="space-y-8">
              <div>
                <h3 className={designSystem.heading.h3}>Media Gallery</h3>
                <div className={designSystem.responsive.mediaGallery}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                    <div key={item} className="bg-gray-200 rounded-lg aspect-square flex items-center justify-center">
                      <span className="text-gray-500 text-2xl">🖼️</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className={designSystem.heading.h3}>Media Slider</h3>
                <div className={designSystem.responsive.mediaSlider}>
                  {[1, 2, 3, 4, 5].map((item) => (
                    <div key={item} className="flex-shrink-0 w-64 h-40 bg-gray-200 rounded-lg flex items-center justify-center">
                      <span className="text-gray-500 text-xl">📹 Video {item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Implementation Guide */}
          <section>
            <h2 className={designSystem.heading.h2}>9. Implementation Guide</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className={designSystem.heading.h4}>Using Responsive Patterns</h3>
              <pre className="text-sm bg-white p-4 rounded-lg mt-4 overflow-x-auto">
{`// Import design system
import { designSystem } from '../../styles/components';

// Container patterns
<div className={designSystem.responsive.containerFixed}>
  Fixed width container
</div>

// Grid patterns
<div className={designSystem.responsive.gridCards}>
  <div>Card 1</div>
  <div>Card 2</div>
  <div>Card 3</div>
</div>

// Flexbox patterns
<div className={designSystem.responsive.flexHero}>
  <div>Hero content</div>
  <div>Hero image</div>
</div>

// Typography patterns
<h1 className={designSystem.responsive.textHero}>
  Responsive Hero Title
</h1>

// Visibility patterns
<div className={designSystem.responsive.showMobile}>
  Mobile only content
</div>
<div className={designSystem.responsive.hideDesktop}>
  Hidden on desktop
</div>
`}
              </pre>
            </div>
          </section>

          {/* Breakpoint Reference */}
          <section>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className={`${designSystem.heading.h4} text-blue-800`}>📐 Breakpoint Reference</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="text-blue-700">
                  <p><strong>xs:</strong> 475px and up</p>
                  <p><strong>sm:</strong> 640px and up</p>
                  <p><strong>md:</strong> 768px and up</p>
                  <p><strong>lg:</strong> 1024px and up</p>
                </div>
                <div className="text-blue-700">
                  <p><strong>xl:</strong> 1280px and up</p>
                  <p><strong>2xl:</strong> 1536px and up</p>
                  <p><strong>3xl:</strong> 1920px and up</p>
                  <p><strong>mobile:</strong> up to 639px</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export { ResponsivePatternExamples }; 