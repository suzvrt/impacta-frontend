import React from 'react';
import { designSystem } from '../../styles/components';

interface CircularProgressProps {
  value: number;
  max?: number;
  size?: 'tiny' | 'small' | 'medium' | 'large' | 'xlarge';
  strokeWidth?: number;
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'secondary';
  animated?: boolean;
  glow?: boolean;
  showPercentage?: boolean;
  showValue?: boolean;
  label?: string;
  className?: string;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  value,
  max = 100,
  size = 'medium',
  strokeWidth = 4,
  variant = 'default',
  animated = false,
  glow = false,
  showPercentage = false,
  showValue = false,
  label,
  className = '',
}) => {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);
  
  const sizeClasses = {
    tiny: designSystem.progressIndicators.circularTiny,
    small: designSystem.progressIndicators.circularSmall,
    medium: designSystem.progressIndicators.circularMedium,
    large: designSystem.progressIndicators.circularLarge,
    xlarge: designSystem.progressIndicators.circularXLarge,
  };

  const sizeValues = {
    tiny: 24,
    small: 32,
    medium: 48,
    large: 64,
    xlarge: 80,
  };

  const variantColors = {
    default: 'text-impacta-500',
    success: 'text-green-500',
    warning: 'text-yellow-500',
    error: 'text-red-500',
    info: 'text-blue-500',
    secondary: 'text-gray-500',
  };

  const sizeValue = sizeValues[size];
  const radius = (sizeValue - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const containerClasses = [
    designSystem.progressIndicators.circularContainer,
    sizeClasses[size],
    className,
  ].join(' ');

  const svgClasses = [
    designSystem.progressIndicators.circularSvg,
    glow && designSystem.progressIndicators.circularGlow,
    animated && designSystem.progressIndicators.circularAnimated,
  ].filter(Boolean).join(' ');

  const progressClasses = [
    designSystem.progressIndicators.circularFill,
    variantColors[variant],
  ].join(' ');

  const progressStyle = {
    '--progress-value': percentage.toString(),
  } as React.CSSProperties;

  return (
    <div className={designSystem.progressIndicators.responsiveContainer}>
      {label && (
        <div className="text-center mb-2">
          <span className={designSystem.progressIndicators.progressLabel}>
            {label}
          </span>
        </div>
      )}
      
      <div className={containerClasses}>
        <svg
          className={svgClasses}
          width={sizeValue}
          height={sizeValue}
          viewBox={`0 0 ${sizeValue} ${sizeValue}`}
          style={progressStyle}
        >
          {/* Background Circle */}
          <circle
            cx={sizeValue / 2}
            cy={sizeValue / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            className={designSystem.progressIndicators.circularBackground}
          />
          
          {/* Progress Circle */}
          <circle
            cx={sizeValue / 2}
            cy={sizeValue / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            strokeWidth={strokeWidth}
            strokeDasharray={strokeDasharray}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            className={progressClasses}
            style={{
              transition: 'stroke-dashoffset 0.5s ease-in-out',
            }}
          />
        </svg>
        
        {/* Center Content */}
        {(showPercentage || showValue) && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className={`text-center font-semibold ${
              size === 'tiny' ? 'text-xs' :
              size === 'small' ? 'text-sm' :
              size === 'medium' ? 'text-base' :
              size === 'large' ? 'text-lg' :
              'text-xl'
            }`}>
              {showPercentage && `${Math.round(percentage)}%`}
              {showValue && !showPercentage && `${value}/${max}`}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export { CircularProgress }; 