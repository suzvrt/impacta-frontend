import React from 'react';
import { designSystem } from '../../styles/components';

interface ProgressBarProps {
  value: number;
  max?: number;
  size?: 'tiny' | 'small' | 'medium' | 'large' | 'xlarge';
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'secondary' | 'gradient';
  animated?: boolean;
  striped?: boolean;
  glow?: boolean;
  pulse?: boolean;
  label?: string;
  showValue?: boolean;
  showPercentage?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  value,
  max = 100,
  size = 'medium',
  variant = 'default',
  animated = false,
  striped = false,
  glow = false,
  pulse = false,
  label,
  showValue = false,
  showPercentage = false,
  className = '',
  style = {},
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const sizeClasses = {
    tiny: designSystem.progressIndicators.barTiny,
    small: designSystem.progressIndicators.barSmall,
    medium: designSystem.progressIndicators.barMedium,
    large: designSystem.progressIndicators.barLarge,
    xlarge: designSystem.progressIndicators.barXLarge,
  };

  const variantClasses = {
    default: designSystem.progressIndicators.barFill,
    success: designSystem.progressIndicators.barSuccess,
    warning: designSystem.progressIndicators.barWarning,
    error: designSystem.progressIndicators.barError,
    info: designSystem.progressIndicators.barInfo,
    secondary: designSystem.progressIndicators.barSecondary,
    gradient: designSystem.progressIndicators.barGradient,
  };

  const containerClasses = [
    designSystem.progressIndicators.barContainer,
    sizeClasses[size],
    className,
  ].join(' ');

  const fillClasses = [
    variantClasses[variant],
    animated && designSystem.progressIndicators.barAnimated,
    striped && designSystem.progressIndicators.barStriped,
    glow && designSystem.progressIndicators.barGlow,
    pulse && designSystem.progressIndicators.barPulse,
    designSystem.progressIndicators.willChangeProgress,
  ].filter(Boolean).join(' ');

  const progressStyle = {
    width: `${percentage}%`,
    '--progress-width': `${percentage}%`,
    ...style,
  };

  return (
    <div className={designSystem.progressIndicators.responsiveContainer}>
      {label && (
        <div className="flex justify-between items-center mb-2">
          <span className={designSystem.progressIndicators.progressLabel}>
            {label}
          </span>
          {(showValue || showPercentage) && (
            <span className={designSystem.progressIndicators.progressValue}>
              {showValue && `${value}/${max}`}
              {showValue && showPercentage && ' • '}
              {showPercentage && `${Math.round(percentage)}%`}
            </span>
          )}
        </div>
      )}
      
      <div
        className={containerClasses}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={label}
      >
        <div
          className={fillClasses}
          style={progressStyle}
        />
      </div>
    </div>
  );
};

export { ProgressBar }; 