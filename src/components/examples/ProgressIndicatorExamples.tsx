import React, { useState, useEffect } from 'react';
import { designSystem } from '../../styles/components';
import { ProgressBar, CircularProgress, StepProgress, type Step } from '../ui';

/**
 * ProgressIndicatorExamples Component
 * 
 * Demonstrates all progress indicator patterns available in the É Divino design system.
 * These patterns provide visual feedback for loading states, task completion, and step-by-step processes.
 */
const ProgressIndicatorExamples: React.FC = () => {
  const [animatedProgress, setAnimatedProgress] = useState(0);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  // Sample steps data
  const horizontalSteps: Step[] = [
    { id: '1', label: 'Account Setup', status: 'completed', description: 'Create your account' },
    { id: '2', label: 'Profile Info', status: 'completed', description: 'Add personal details' },
    { id: '3', label: 'Verification', status: 'current', description: 'Verify your email' },
    { id: '4', label: 'Complete', status: 'pending', description: 'Finish setup' },
  ];

  const verticalSteps: Step[] = [
    { 
      id: '1', 
      label: 'Project Submitted', 
      status: 'completed', 
      description: 'Your project has been submitted for review',
      date: '2024-01-15'
    },
    { 
      id: '2', 
      label: 'Under Review', 
      status: 'completed', 
      description: 'Our team is reviewing your project details',
      date: '2024-01-18'
    },
    { 
      id: '3', 
      label: 'Approved', 
      status: 'current', 
      description: 'Project approved and ready for funding',
      date: '2024-01-20'
    },
    { 
      id: '4', 
      label: 'Funding Active', 
      status: 'pending', 
      description: 'Project is now available for investors',
      date: 'Pending'
    },
  ];

  // Animated progress effect
  useEffect(() => {
    const interval = setInterval(() => {
      setAnimatedProgress(prev => {
        const next = prev + 1;
        return next > 100 ? 0 : next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Upload simulation
  const simulateUpload = () => {
    setIsUploading(true);
    setUploadProgress(0);
    
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        const next = prev + Math.random() * 10;
        if (next >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          return 100;
        }
        return next;
      });
    }, 200);
  };

  return (
    <div className={`${designSystem.container} py-8`}>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className={designSystem.heading.h1}>
            Progress Indicator Examples
          </h1>
          <p className={designSystem.heading.subtitle}>
            Comprehensive demonstration of progress indicator patterns in the É Divino design system
          </p>
        </div>

        <div className="space-y-12">
          
          {/* Progress Bars */}
          <section>
            <h2 className={designSystem.heading.h2}>1. Progress Bars</h2>
            
            <div className="space-y-8">
              {/* Basic Progress Bars */}
              <div>
                <h3 className={designSystem.heading.h3}>Basic Progress Bars</h3>
                <div className="space-y-4">
                  <ProgressBar 
                    value={30} 
                    label="Basic Progress" 
                    showPercentage 
                  />
                  <ProgressBar 
                    value={65} 
                    label="With Value Display" 
                    showValue 
                    showPercentage 
                  />
                  <ProgressBar 
                    value={85} 
                    label="Near Complete" 
                    showPercentage 
                    variant="success" 
                  />
                </div>
              </div>

              {/* Size Variations */}
              <div>
                <h3 className={designSystem.heading.h3}>Size Variations</h3>
                <div className="space-y-4">
                  <ProgressBar value={40} size="tiny" label="Tiny" showPercentage />
                  <ProgressBar value={50} size="small" label="Small" showPercentage />
                  <ProgressBar value={60} size="medium" label="Medium" showPercentage />
                  <ProgressBar value={70} size="large" label="Large" showPercentage />
                  <ProgressBar value={80} size="xlarge" label="Extra Large" showPercentage />
                </div>
              </div>

              {/* Color Variants */}
              <div>
                <h3 className={designSystem.heading.h3}>Color Variants</h3>
                <div className="space-y-4">
                  <ProgressBar value={45} variant="default" label="Default" showPercentage />
                  <ProgressBar value={80} variant="success" label="Success" showPercentage />
                  <ProgressBar value={60} variant="warning" label="Warning" showPercentage />
                  <ProgressBar value={35} variant="error" label="Error" showPercentage />
                  <ProgressBar value={70} variant="info" label="Info" showPercentage />
                  <ProgressBar value={55} variant="gradient" label="Gradient" showPercentage />
                </div>
              </div>

              {/* Animated Progress */}
              <div>
                <h3 className={designSystem.heading.h3}>Animated Progress</h3>
                <div className="space-y-4">
                  <ProgressBar 
                    value={animatedProgress} 
                    label="Animated Progress" 
                    showPercentage 
                    animated 
                  />
                  <ProgressBar 
                    value={75} 
                    label="Striped Progress" 
                    showPercentage 
                    striped 
                  />
                  <ProgressBar 
                    value={60} 
                    label="Glowing Progress" 
                    showPercentage 
                    glow 
                  />
                  <ProgressBar 
                    value={45} 
                    label="Pulsing Progress" 
                    showPercentage 
                    pulse 
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Circular Progress */}
          <section>
            <h2 className={designSystem.heading.h2}>2. Circular Progress</h2>
            
            <div className="space-y-8">
              {/* Basic Circular Progress */}
              <div>
                <h3 className={designSystem.heading.h3}>Basic Circular Progress</h3>
                <div className="flex flex-wrap gap-8 items-center">
                  <CircularProgress value={25} showPercentage />
                  <CircularProgress value={50} showPercentage />
                  <CircularProgress value={75} showPercentage />
                  <CircularProgress value={100} showPercentage />
                </div>
              </div>

              {/* Size Variations */}
              <div>
                <h3 className={designSystem.heading.h3}>Size Variations</h3>
                <div className="flex flex-wrap gap-8 items-center">
                  <CircularProgress value={60} size="tiny" showPercentage />
                  <CircularProgress value={60} size="small" showPercentage />
                  <CircularProgress value={60} size="medium" showPercentage />
                  <CircularProgress value={60} size="large" showPercentage />
                  <CircularProgress value={60} size="xlarge" showPercentage />
                </div>
              </div>

              {/* Color Variants */}
              <div>
                <h3 className={designSystem.heading.h3}>Color Variants</h3>
                <div className="flex flex-wrap gap-8 items-center">
                  <CircularProgress value={70} variant="default" showPercentage />
                  <CircularProgress value={70} variant="success" showPercentage />
                  <CircularProgress value={70} variant="warning" showPercentage />
                  <CircularProgress value={70} variant="error" showPercentage />
                  <CircularProgress value={70} variant="info" showPercentage />
                </div>
              </div>

              {/* With Labels */}
              <div>
                <h3 className={designSystem.heading.h3}>With Labels</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <CircularProgress 
                    value={75} 
                    label="Task Progress" 
                    showPercentage 
                    variant="success" 
                  />
                  <CircularProgress 
                    value={45} 
                    label="Upload Status" 
                    showValue 
                    max={100} 
                    variant="info" 
                  />
                  <CircularProgress 
                    value={animatedProgress} 
                    label="Live Progress" 
                    showPercentage 
                    animated 
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Step Progress */}
          <section>
            <h2 className={designSystem.heading.h2}>3. Step Progress</h2>
            
            <div className="space-y-8">
              {/* Horizontal Steps */}
              <div>
                <h3 className={designSystem.heading.h3}>Horizontal Steps</h3>
                <div className="space-y-6">
                  <StepProgress steps={horizontalSteps} />
                  <StepProgress steps={horizontalSteps} showDescriptions />
                </div>
              </div>

              {/* Vertical Steps */}
              <div>
                <h3 className={designSystem.heading.h3}>Vertical Steps</h3>
                <div className="max-w-md">
                  <StepProgress 
                    steps={verticalSteps} 
                    orientation="vertical" 
                    showDescriptions 
                    showDates 
                  />
                </div>
              </div>
            </div>
          </section>

          {/* Upload Progress */}
          <section>
            <h2 className={designSystem.heading.h2}>4. Upload Progress</h2>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <button 
                  onClick={simulateUpload}
                  disabled={isUploading}
                  className={`px-4 py-2 bg-divino-500 text-white rounded-lg transition-all duration-200 ${
                    isUploading 
                      ? 'opacity-50 cursor-not-allowed' 
                      : 'hover:bg-divino-600'
                  }`}
                >
                  {isUploading ? 'Uploading...' : 'Start Upload'}
                </button>
                
                {uploadProgress > 0 && (
                  <span className="text-sm text-gray-600">
                    {uploadProgress.toFixed(1)}% Complete
                  </span>
                )}
              </div>
              
              <div className={designSystem.progressIndicators.uploadContainer}>
                <div className={designSystem.progressIndicators.uploadHeader}>
                  <span className={designSystem.progressIndicators.uploadFilename}>
                    project-documents.pdf
                  </span>
                  <span className={designSystem.progressIndicators.uploadSize}>
                    2.4 MB
                  </span>
                </div>
                
                <div className={designSystem.progressIndicators.uploadProgress}>
                  <div 
                    className={designSystem.progressIndicators.uploadFill}
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
                
                <div className={`${designSystem.progressIndicators.uploadStatus} ${
                  uploadProgress === 100 ? designSystem.progressIndicators.uploadComplete : ''
                }`}>
                  {uploadProgress === 100 ? '✓ Upload Complete' : `${uploadProgress.toFixed(1)}% uploaded`}
                </div>
              </div>
            </div>
          </section>

          {/* Loading States */}
          <section>
            <h2 className={designSystem.heading.h2}>5. Loading States</h2>
            
            <div className="space-y-8">
              {/* Loading Spinners */}
              <div>
                <h3 className={designSystem.heading.h3}>Loading Spinners</h3>
                <div className="flex flex-wrap gap-8 items-center">
                  <div className={designSystem.progressIndicators.spinnerContainer}>
                    <svg 
                      className={`w-8 h-8 ${designSystem.progressIndicators.spinnerSvg}`}
                      viewBox="0 0 24 24"
                    >
                      <circle 
                        className={designSystem.progressIndicators.spinnerCircle}
                        cx="12" 
                        cy="12" 
                        r="10" 
                        stroke="currentColor" 
                        strokeWidth="4" 
                        fill="none"
                      />
                      <path 
                        className={`${designSystem.progressIndicators.spinnerPath} text-divino-500`}
                        fill="currentColor" 
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  </div>
                  
                  <div className={designSystem.progressIndicators.spinnerContainer}>
                    <svg 
                      className={`w-6 h-6 ${designSystem.progressIndicators.spinnerSvg} ${designSystem.progressIndicators.spinnerGlow}`}
                      viewBox="0 0 24 24"
                    >
                      <circle 
                        className={designSystem.progressIndicators.spinnerCircle}
                        cx="12" 
                        cy="12" 
                        r="10" 
                        stroke="currentColor" 
                        strokeWidth="4" 
                        fill="none"
                      />
                      <path 
                        className={`${designSystem.progressIndicators.spinnerPath} text-divino-500`}
                        fill="currentColor" 
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Loading Dots */}
              <div>
                <h3 className={designSystem.heading.h3}>Loading Dots</h3>
                <div className="flex flex-wrap gap-8 items-center">
                  <div className={designSystem.progressIndicators.dotsContainer}>
                    <div className={`${designSystem.progressIndicators.dot} ${designSystem.progressIndicators.dotAnimated}`} />
                    <div className={`${designSystem.progressIndicators.dot} ${designSystem.progressIndicators.dotAnimated} ${designSystem.progressIndicators.dotDelay1}`} />
                    <div className={`${designSystem.progressIndicators.dot} ${designSystem.progressIndicators.dotAnimated} ${designSystem.progressIndicators.dotDelay2}`} />
                  </div>
                  
                  <div className={designSystem.progressIndicators.dotsContainer}>
                    <div className={`${designSystem.progressIndicators.dot} bg-green-500 ${designSystem.progressIndicators.dotAnimated}`} />
                    <div className={`${designSystem.progressIndicators.dot} bg-green-500 ${designSystem.progressIndicators.dotAnimated} ${designSystem.progressIndicators.dotDelay1}`} />
                    <div className={`${designSystem.progressIndicators.dot} bg-green-500 ${designSystem.progressIndicators.dotAnimated} ${designSystem.progressIndicators.dotDelay2}`} />
                  </div>
                </div>
              </div>

              {/* Loading Bars */}
              <div>
                <h3 className={designSystem.heading.h3}>Loading Bars</h3>
                <div className="space-y-4">
                  <div className={designSystem.progressIndicators.loadingBarContainer}>
                    <div className={designSystem.progressIndicators.loadingBar} />
                  </div>
                  
                  <div className={designSystem.progressIndicators.loadingBarContainer}>
                    <div className={`${designSystem.progressIndicators.loadingBar} ${designSystem.progressIndicators.loadingBarIndeterminate}`} />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Multi-step Progress */}
          <section>
            <h2 className={designSystem.heading.h2}>6. Multi-step Progress</h2>
            
            <div className={designSystem.progressIndicators.multiStepContainer}>
              <div className={designSystem.progressIndicators.multiStepHeader}>
                <div className={designSystem.progressIndicators.multiStepTitle}>
                  Project Registration
                </div>
                <div className={designSystem.progressIndicators.multiStepProgress}>
                  Step 3 of 5
                </div>
              </div>
              
              <div className={designSystem.progressIndicators.multiStepBar}>
                <div 
                  className={designSystem.progressIndicators.multiStepFill}
                  style={{ width: '60%' }}
                />
              </div>
              
              <div className={designSystem.progressIndicators.multiStepSteps}>
                {['Basic Info', 'Details', 'Review', 'Payment', 'Complete'].map((step, index) => (
                  <div key={index} className={designSystem.progressIndicators.multiStepStep}>
                    <div className={`${designSystem.progressIndicators.multiStepStepNumber} ${
                      index < 3 ? 'bg-divino-500 text-white' : 
                      index === 3 ? 'bg-divino-500 text-white' : 
                      'bg-gray-200 text-gray-500'
                    }`}>
                      {index + 1}
                    </div>
                    <div className={`${designSystem.progressIndicators.multiStepStepLabel} ${
                      index < 3 ? 'text-divino-600' : 
                      index === 3 ? 'text-divino-600 font-semibold' : 
                      'text-gray-500'
                    }`}>
                      {step}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Usage Examples */}
          <section>
            <h2 className={designSystem.heading.h2}>7. Usage Examples</h2>
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className={designSystem.heading.h4}>Implementation</h3>
              <pre className="text-sm bg-white p-4 rounded-lg mt-2 overflow-x-auto">
{`// Import components
import { ProgressBar, CircularProgress, StepProgress } from '../components/ui';

// Progress Bar
<ProgressBar 
  value={75} 
  label="Task Progress" 
  showPercentage 
  variant="success" 
/>

// Circular Progress
<CircularProgress 
  value={60} 
  size="large" 
  showPercentage 
  variant="info" 
/>

// Step Progress
const steps = [
  { id: '1', label: 'Start', status: 'completed' },
  { id: '2', label: 'Process', status: 'current' },
  { id: '3', label: 'Complete', status: 'pending' }
];

<StepProgress steps={steps} showDescriptions />
`}
              </pre>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export { ProgressIndicatorExamples }; 