import React from 'react';
import { designSystem } from '../../styles/components';

interface CardProps {
  variant?: 'base' | 'elevated' | 'interactive' | 'stats' | 'hero' | 'feature';
  size?: 'default' | 'small' | 'large' | 'lg' | 'sm'; // Added sm and lg for backward compatibility
  interactive?: boolean; // Backward compatibility
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  role?: string;
  tabIndex?: number;
  'aria-label'?: string;
  hover?: 'scale' | 'float' | 'glow' | 'none';
  loading?: boolean;
}

export const Card: React.FC<CardProps> = ({
  variant = 'base',
  size,
  interactive,
  children,
  className = '',
  onClick,
  role,
  tabIndex,
  'aria-label': ariaLabel,
  hover = 'scale',
  loading = false,
}) => {
  // Handle backward compatibility
  let finalVariant = variant;
  if (interactive) {
    finalVariant = 'interactive';
  }
  
  const baseClasses = designSystem.card.base;
  
  // Get the correct variant classes
  let variantClasses = '';
  switch (finalVariant) {
    case 'elevated':
      variantClasses = designSystem.card.elevated;
      break;
    case 'interactive':
      variantClasses = designSystem.card.interactive;
      break;
    case 'stats':
      variantClasses = designSystem.card.variants.stats;
      break;
    case 'hero':
      variantClasses = designSystem.card.variants.hero;
      break;
    case 'feature':
      variantClasses = designSystem.card.variants.feature;
      break;
    default:
      variantClasses = designSystem.card.variants.default;
  }
  
  // Get size classes
  let sizeClasses = '';
  if (size) {
    switch (size) {
      case 'small':
      case 'sm':
        sizeClasses = designSystem.card.padding.sm;
        break;
      case 'large':
      case 'lg':
        sizeClasses = designSystem.card.padding.lg;
        break;
      default:
        sizeClasses = designSystem.card.padding.md;
    }
  } else {
    sizeClasses = designSystem.card.padding.md;
  }

  // Add micro-interactions based on props
  let microInteractions = '';
  if (onClick || interactive || finalVariant === 'interactive') {
    const hoverEffect = hover === 'float' ? designSystem.microInteractions.cardFloat :
                       hover === 'glow' ? designSystem.microInteractions.cardGlow :
                       hover === 'none' ? '' : designSystem.microInteractions.cardHover;
    
    microInteractions = [
      `sm:${hoverEffect}`,
      designSystem.microInteractions.cardClick,
      designSystem.microInteractions.focusVisible,
      designSystem.touchOptimization.touchMinimum,
      designSystem.touch.interactive,
      'cursor-pointer',
    ].join(' ');
  }

  // Add loading state
  const loadingClasses = loading ? designSystem.microInteractions.loadingPulse : '';

  const finalClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${microInteractions} ${loadingClasses} ${className}`;

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (loading) return;
    
    // Add click animation
    const card = e.currentTarget;
    card.classList.add('animate-pulse-once');
    
    // Remove animation class after animation completes
    setTimeout(() => {
      card.classList.remove('animate-pulse-once');
    }, 200);
    
    if (onClick) {
      onClick();
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="animate-pulse">
          <div className="space-y-4">
            <div className={designSystem.skeleton.title} />
            <div className={designSystem.skeleton.text} />
            <div className={designSystem.skeleton.text} />
          </div>
        </div>
      );
    }
    
    return children;
  };

  return (
    <div
      className={finalClasses}
      onClick={onClick ? handleClick : undefined}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      aria-disabled={loading}
    >
      {renderContent()}
    </div>
  );
};