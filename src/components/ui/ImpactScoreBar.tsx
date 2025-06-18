import React from 'react';
import { InformationCircleIcon } from '@heroicons/react/24/outline';
import { designSystem } from '../../styles/components';

interface ImpactScoreBarProps {
  score?: number; // 0-100 impact score
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  showLabel?: boolean;
  showInfoIcon?: boolean;
  label?: string;
  className?: string;
  onInfoClick?: (e?: React.MouseEvent) => void;
}

export const ImpactScoreBar: React.FC<ImpactScoreBarProps> = ({
  score = 0,
  size = 'md',
  showText = true,
  showLabel = false,
  showInfoIcon = false,
  label = 'Impacto',
  className = '',
  onInfoClick,
}) => {
  // Ensure score is within valid range
  const normalizedScore = Math.max(0, Math.min(100, score));
  
  // Determine color based on score using design system
  const getScoreColor = (score: number) => {
    if (score >= 81) return designSystem.impactScore.fill.excellent;
    if (score >= 61) return designSystem.impactScore.fill.good;
    if (score >= 31) return designSystem.impactScore.fill.medium;
    return designSystem.impactScore.fill.low;
  };

  // Get text color for score display using design system
  const getTextColor = (score: number) => {
    if (score >= 81) return designSystem.impactScore.text.excellent;
    if (score >= 61) return designSystem.impactScore.text.good;
    if (score >= 31) return designSystem.impactScore.text.medium;
    return designSystem.impactScore.text.low;
  };

  // Handle info icon click with proper event handling
  const handleInfoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (onInfoClick) {
      onInfoClick(e);
    }
  };

  return (
    <div className={className}>
      {showLabel && (
        <div className={`flex items-center justify-between mb-1 ${designSystem.impactScore.spacing[size]}`}>
          <div className="flex items-center gap-2">
            <span className={`${designSystem.impactScore.label} ${designSystem.impactScore.textSize[size]}`}>
              {label}
            </span>
            {showInfoIcon && onInfoClick && (
              <button
                onClick={handleInfoClick}
                className="p-1 rounded-full hover:bg-navy/10 transition-colors pointer-events-auto relative z-20"
                title="Saiba mais sobre a pontuação de impacto"
                type="button"
              >
                <InformationCircleIcon className="w-4 h-4 text-navy/60 hover:text-navy/80" />
              </button>
            )}
          </div>
          {showText && (
            <span className={`font-semibold ${designSystem.impactScore.textSize[size]} ${getTextColor(normalizedScore)}`}>
              {Math.round(normalizedScore)}
            </span>
          )}
        </div>
      )}
      
      <div className="flex items-center gap-3">
        <div className={designSystem.impactScore.bar[size]}>
          <div 
            className={getScoreColor(normalizedScore)}
            style={{ width: `${normalizedScore}%` }}
          />
        </div>
        
        {!showLabel && showText && (
          <div className="flex items-center gap-2">
            <span className={`font-semibold ${designSystem.impactScore.textSize[size]} ${getTextColor(normalizedScore)} min-w-[2rem] text-right`}>
              {Math.round(normalizedScore)}
            </span>
            {showInfoIcon && onInfoClick && (
              <button
                onClick={handleInfoClick}
                className="p-1 rounded-full hover:bg-navy/10 transition-colors pointer-events-auto relative z-20"
                title="Saiba mais sobre a pontuação de impacto"
                type="button"
              >
                <InformationCircleIcon className="w-4 h-4 text-navy/60 hover:text-navy/80" />
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}; 