import React from 'react';
import { designSystem } from '../../styles/components';

interface Step {
  id: string;
  label: string;
  description?: string;
  status: 'pending' | 'current' | 'completed' | 'error' | 'skipped';
  date?: string;
}

interface StepProgressProps {
  steps: Step[];
  orientation?: 'horizontal' | 'vertical';
  showConnectors?: boolean;
  showDescriptions?: boolean;
  showDates?: boolean;
  className?: string;
}

const StepProgress: React.FC<StepProgressProps> = ({
  steps,
  orientation = 'horizontal',
  showConnectors = true,
  showDescriptions = false,
  showDates = false,
  className = '',
}) => {
  const getStepNumberClasses = (status: Step['status']) => {
    const baseClasses = designSystem.progressIndicators.stepNumber;
    
    switch (status) {
      case 'pending':
        return `${baseClasses} ${designSystem.progressIndicators.stepPending}`;
      case 'current':
        return `${baseClasses} ${designSystem.progressIndicators.stepCurrent}`;
      case 'completed':
        return `${baseClasses} ${designSystem.progressIndicators.stepCompleted}`;
      case 'error':
        return `${baseClasses} ${designSystem.progressIndicators.stepError}`;
      case 'skipped':
        return `${baseClasses} ${designSystem.progressIndicators.stepSkipped}`;
      default:
        return `${baseClasses} ${designSystem.progressIndicators.stepPending}`;
    }
  };

  const getStepLabelClasses = (status: Step['status']) => {
    const baseClasses = designSystem.progressIndicators.stepLabel;
    
    switch (status) {
      case 'pending':
        return `${baseClasses} ${designSystem.progressIndicators.stepLabelPending}`;
      case 'current':
        return `${baseClasses} ${designSystem.progressIndicators.stepLabelCurrent}`;
      case 'completed':
        return `${baseClasses} ${designSystem.progressIndicators.stepLabelCompleted}`;
      case 'error':
        return `${baseClasses} ${designSystem.progressIndicators.stepLabelError}`;
      case 'skipped':
        return `${baseClasses} ${designSystem.progressIndicators.stepLabelSkipped}`;
      default:
        return `${baseClasses} ${designSystem.progressIndicators.stepLabelPending}`;
    }
  };

  const getConnectorClasses = (currentStatus: Step['status']) => {
    const baseClasses = designSystem.progressIndicators.stepConnector;
    
    if (currentStatus === 'completed') {
      return `${baseClasses} ${designSystem.progressIndicators.stepConnectorCompleted}`;
    }
    if (currentStatus === 'current' || currentStatus === 'error') {
      return `${baseClasses} ${designSystem.progressIndicators.stepConnectorCurrent}`;
    }
    return `${baseClasses} ${designSystem.progressIndicators.stepConnectorPending}`;
  };

  const getStepIcon = (status: Step['status'], index: number) => {
    switch (status) {
      case 'completed':
        return '✓';
      case 'error':
        return '✗';
      case 'skipped':
        return '−';
      default:
        return (index + 1).toString();
    }
  };

  if (orientation === 'vertical') {
    return (
      <div className={`${designSystem.progressIndicators.verticalStepContainer} ${className}`}>
        {steps.map((step, index) => (
          <div key={step.id} className={designSystem.progressIndicators.verticalStepItem}>
            <div className={getStepNumberClasses(step.status)}>
              {getStepIcon(step.status, index)}
            </div>
            
            <div className={designSystem.progressIndicators.verticalStepContent}>
              <div className={designSystem.progressIndicators.verticalStepTitle}>
                {step.label}
              </div>
              
              {showDescriptions && step.description && (
                <div className={designSystem.progressIndicators.verticalStepDescription}>
                  {step.description}
                </div>
              )}
              
              {showDates && step.date && (
                <div className={designSystem.progressIndicators.milestoneDate}>
                  {step.date}
                </div>
              )}
            </div>
            
            {showConnectors && index < steps.length - 1 && (
              <div className={`${designSystem.progressIndicators.verticalStepConnector} ${getConnectorClasses(step.status)}`} />
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={`${designSystem.progressIndicators.stepContainer} ${className}`}>
      {steps.map((step, index) => (
        <React.Fragment key={step.id}>
          <div className={designSystem.progressIndicators.stepItem}>
            <div className={getStepNumberClasses(step.status)}>
              {getStepIcon(step.status, index)}
            </div>
            
            <div className={getStepLabelClasses(step.status)}>
              {step.label}
              {showDescriptions && step.description && (
                <div className="text-xs text-gray-500 mt-1">
                  {step.description}
                </div>
              )}
              {showDates && step.date && (
                <div className={designSystem.progressIndicators.milestoneDate}>
                  {step.date}
                </div>
              )}
            </div>
          </div>
          
          {showConnectors && index < steps.length - 1 && (
            <div className={getConnectorClasses(step.status)} />
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export { StepProgress, type Step }; 