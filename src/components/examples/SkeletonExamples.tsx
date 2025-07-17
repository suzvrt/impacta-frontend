import React, { useState, useEffect } from 'react';
import { designSystem } from '../../styles/components';
import { Skeleton, SkeletonCard, Button } from '../ui';

/**
 * SkeletonExamples Component
 * 
 * Demonstrates all skeleton loading patterns available in the É Divino design system.
 * This component shows how to implement skeleton loading states for different UI patterns.
 */
const SkeletonExamples: React.FC = () => {
  const [loadingStates, setLoadingStates] = useState({
    projects: true,
    metrics: true,
    profile: true,
    list: true,
    table: true,
    modal: true,
  });

  // Simulate loading states
  useEffect(() => {
    const timers = Object.keys(loadingStates).map((key, index) => {
      return setTimeout(() => {
        setLoadingStates(prev => ({ ...prev, [key]: false }));
      }, (index + 1) * 2000); // Staggered loading
    });

    return () => timers.forEach(clearTimeout);
  }, []);

  const resetLoadingStates = () => {
    setLoadingStates({
      projects: true,
      metrics: true,
      profile: true,
      list: true,
      table: true,
      modal: true,
    });
  };

  return (
    <div className={`${designSystem.container} py-8`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className={designSystem.heading.h1}>
            Skeleton Loading Examples
          </h1>
          <p className={designSystem.heading.subtitle}>
            Comprehensive demonstration of skeleton loading patterns in the É Divino design system
          </p>
          <div className="mt-4">
            <Button 
              variant="primary" 
              onClick={resetLoadingStates}
            >
              Reset All Loading States
            </Button>
          </div>
        </div>

        <div className="space-y-12">
          
          {/* Basic Skeleton Components */}
          <section>
            <h2 className={designSystem.heading.h2}>1. Basic Skeleton Components</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              <div className="space-y-4">
                <h3 className={designSystem.heading.h4}>Text Skeletons</h3>
                <Skeleton variant="text" size="sm" />
                <Skeleton variant="text" size="md" />
                <Skeleton variant="text" size="lg" />
                <Skeleton variant="text" lines={3} />
              </div>
              
              <div className="space-y-4">
                <h3 className={designSystem.heading.h4}>Shape Skeletons</h3>
                <Skeleton variant="circular" size="lg" />
                <Skeleton variant="rectangular" width="100%" height="120px" />
                <Skeleton variant="rounded" width="100%" height="80px" />
              </div>
              
              <div className="space-y-4">
                <h3 className={designSystem.heading.h4}>Animation Types</h3>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Shimmer (default)</p>
                  <Skeleton variant="rectangular" animation="shimmer" />
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Pulse</p>
                  <Skeleton variant="rectangular" animation="pulse" />
                </div>
                <div className="space-y-2">
                  <p className="text-sm text-gray-600">Wave</p>
                  <Skeleton variant="rectangular" animation="wave" />
                </div>
              </div>
            </div>
          </section>

          {/* Project Cards */}
          <section>
            <h2 className={designSystem.heading.h2}>2. Project Cards Loading</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {loadingStates.projects ? (
                Array.from({ length: 6 }, (_, index) => (
                  <SkeletonCard
                    key={index}
                    variant="project"
                    lines={3}
                    showBadges={true}
                  />
                ))
              ) : (
                Array.from({ length: 6 }, (_, index) => (
                  <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-lg font-semibold text-divino-500">
                        Project {index + 1}
                      </h3>
                      <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                        Active
                      </span>
                    </div>
                    <div className="aspect-video bg-gray-100 rounded-lg mb-4"></div>
                    <p className="text-gray-600 mb-4">
                      This is a sample project demonstrating how skeleton loading transforms into real content.
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-500">$10,000</span>
                      <span className="text-sm text-gray-500">50% funded</span>
                      <span className="text-sm text-gray-500">30 days left</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Dashboard Metrics */}
          <section>
            <h2 className={designSystem.heading.h2}>3. Dashboard Metrics Loading</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
              {loadingStates.metrics ? (
                Array.from({ length: 4 }, (_, index) => (
                  <SkeletonCard key={index} variant="metric" />
                ))
              ) : (
                [
                  { title: 'Total Projects', value: '24', color: 'text-blue-600' },
                  { title: 'Active Funding', value: '$125K', color: 'text-green-600' },
                  { title: 'Investors', value: '89', color: 'text-purple-600' },
                  { title: 'Success Rate', value: '94%', color: 'text-orange-600' },
                ].map((metric, index) => (
                  <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                    <p className="text-sm text-gray-600 mb-2">{metric.title}</p>
                    <p className={`text-2xl font-bold ${metric.color}`}>{metric.value}</p>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Profile Card */}
          <section>
            <h2 className={designSystem.heading.h2}>4. Profile Card Loading</h2>
            <div className="max-w-2xl mx-auto mt-6">
              {loadingStates.profile ? (
                <SkeletonCard
                  variant="profile"
                  lines={4}
                  showAvatar={true}
                  showActions={true}
                />
              ) : (
                <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
                  <div className="flex items-center space-x-4 mb-6">
                    <div className="w-16 h-16 bg-divino-500 rounded-full flex items-center justify-center">
                      <span className="text-white font-semibold text-lg">JD</span>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-divino-500">John Doe</h3>
                      <p className="text-gray-600">Social Impact Investor</p>
                    </div>
                  </div>
                  <div className="space-y-3">
                    <p className="text-gray-600">
                      Passionate about sustainable development and social impact investing.
                    </p>
                    <p className="text-gray-600">
                      Focused on projects that drive positive change in communities.
                    </p>
                    <p className="text-gray-600">
                      Portfolio includes education, healthcare, and environmental initiatives.
                    </p>
                  </div>
                  <div className="flex space-x-3 mt-6">
                    <Button variant="primary">Connect</Button>
                    <Button variant="secondary">View Profile</Button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* List Items */}
          <section>
            <h2 className={designSystem.heading.h2}>5. List Items Loading</h2>
            <div className="max-w-4xl mx-auto mt-6">
              <div className="space-y-4">
                {loadingStates.list ? (
                  Array.from({ length: 5 }, (_, index) => (
                    <SkeletonCard
                      key={index}
                      variant="list"
                      showAvatar={true}
                      showBadges={true}
                    />
                  ))
                ) : (
                  [
                    { name: 'Clean Water Initiative', status: 'Active', funding: '$45,000' },
                    { name: 'Education for All', status: 'Completed', funding: '$32,000' },
                    { name: 'Sustainable Agriculture', status: 'In Progress', funding: '$58,000' },
                    { name: 'Healthcare Access', status: 'Active', funding: '$67,000' },
                    { name: 'Renewable Energy', status: 'Planning', funding: '$89,000' },
                  ].map((item, index) => (
                    <div key={index} className="flex items-center space-x-4 p-4 bg-white rounded-lg border border-gray-200">
                      <div className="w-12 h-12 bg-divino-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-semibold">{item.name.charAt(0)}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-divino-500">{item.name}</h4>
                        <p className="text-gray-600 text-sm">Funding: {item.funding}</p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        item.status === 'Active' ? 'bg-green-100 text-green-800' :
                        item.status === 'Completed' ? 'bg-blue-100 text-blue-800' :
                        item.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>

          {/* Table Loading */}
          <section>
            <h2 className={designSystem.heading.h2}>6. Table Loading</h2>
            <div className="max-w-6xl mx-auto mt-6">
              {loadingStates.table ? (
                <SkeletonCard variant="table" lines={6} />
              ) : (
                <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                  <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                    <div className="grid grid-cols-4 gap-4">
                      <div className="font-semibold text-gray-700">Project</div>
                      <div className="font-semibold text-gray-700">Status</div>
                      <div className="font-semibold text-gray-700">Funding</div>
                      <div className="font-semibold text-gray-700">Progress</div>
                    </div>
                  </div>
                  {[
                    { project: 'Clean Water Initiative', status: 'Active', funding: '$45,000', progress: '75%' },
                    { project: 'Education for All', status: 'Completed', funding: '$32,000', progress: '100%' },
                    { project: 'Sustainable Agriculture', status: 'In Progress', funding: '$58,000', progress: '45%' },
                    { project: 'Healthcare Access', status: 'Active', funding: '$67,000', progress: '60%' },
                    { project: 'Renewable Energy', status: 'Planning', funding: '$89,000', progress: '10%' },
                  ].map((row, index) => (
                    <div key={index} className="px-6 py-4 border-b border-gray-200 last:border-0">
                      <div className="grid grid-cols-4 gap-4">
                        <div className="text-divino-500 font-medium">{row.project}</div>
                        <div className="text-gray-600">{row.status}</div>
                        <div className="text-gray-600">{row.funding}</div>
                        <div className="text-gray-600">{row.progress}</div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Modal Loading */}
          <section>
            <h2 className={designSystem.heading.h2}>7. Modal Loading</h2>
            <div className="max-w-2xl mx-auto mt-6">
              {loadingStates.modal ? (
                <SkeletonCard variant="modal" lines={6} />
              ) : (
                <div className="bg-white rounded-xl p-6 shadow-xl border border-gray-200">
                  <div className="flex items-center justify-between pb-4 border-b border-gray-200">
                    <h3 className="text-lg font-semibold text-divino-500">Project Details</h3>
                    <button className="w-6 h-6 bg-gray-200 rounded hover:bg-gray-300">×</button>
                  </div>
                  <div className="py-4 space-y-4">
                    <p className="text-gray-600">
                      This modal demonstrates how skeleton loading can be used for modal content.
                    </p>
                    <p className="text-gray-600">
                      The skeleton provides a smooth transition while the actual content loads.
                    </p>
                    <p className="text-gray-600">
                      This improves user experience by showing the expected structure immediately.
                    </p>
                  </div>
                  <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
                    <Button variant="secondary">Cancel</Button>
                    <Button variant="primary">Save</Button>
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Usage Code Examples */}
          <section>
            <h2 className={designSystem.heading.h2}>8. Usage Examples</h2>
            <div className="mt-6 bg-gray-50 rounded-lg p-6">
              <h3 className={designSystem.heading.h4}>Basic Usage</h3>
              <pre className="text-sm bg-white p-4 rounded-lg mt-2 overflow-x-auto">
{`// Import components
import { Skeleton, SkeletonCard } from '../ui';

// Basic skeleton
<Skeleton variant="text" size="md" />

// Project card skeleton
<SkeletonCard 
  variant="project" 
  lines={3} 
  showBadges={true} 
/>

// Conditional loading
{loading ? (
  <SkeletonCard variant="project" />
) : (
  <ProjectCard project={project} />
)}`}
              </pre>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export { SkeletonExamples }; 