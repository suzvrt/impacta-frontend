import React, { useState } from 'react';
import { designSystem } from '../../styles/components';

interface CardProps {
  variant?: 'base' | 'elevated' | 'interactive' | 'stats' | 'hero' | 'feature' | 'expandable';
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
  // Expandable card props
  expandable?: boolean;
  defaultExpanded?: boolean;
  onExpandChange?: (expanded: boolean) => void;
  expandIcon?: React.ReactNode;
  collapseIcon?: React.ReactNode;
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
  // Expandable card props
  expandable = false,
  defaultExpanded = false,
  onExpandChange,
  expandIcon,
  collapseIcon,
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  // Handle backward compatibility
  let finalVariant = variant;
  if (interactive) {
    finalVariant = 'interactive';
  }

  // Handle expandable functionality
  const handleExpandToggle = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!expandable) {
      if (onClick) onClick();
      return;
    }

    e.stopPropagation();
    const newExpanded = !isExpanded;
    setIsExpanded(newExpanded);
    if (onExpandChange) {
      onExpandChange(newExpanded);
    }
  };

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
    case 'expandable':
      variantClasses = designSystem.card.interactive + ' ' + designSystem.microInteractions.cardClick;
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
  if (onClick || interactive || finalVariant === 'interactive' || expandable) {
    const hoverEffect = hover === 'float' ? designSystem.microInteractions.cardFloat :
                       hover === 'glow' ? designSystem.microInteractions.cardGlow :
                       hover === 'none' ? '' : designSystem.microInteractions.cardHover;

    microInteractions = [
      `sm:${hoverEffect}`,
      expandable ? 'hover:shadow-lg' : designSystem.microInteractions.cardClick,
      designSystem.microInteractions.focusVisible,
      designSystem.touchOptimization.touchMinimum,
      designSystem.touch.interactive,
      'cursor-pointer',
    ].join(' ');
  }

  // Add expandable-specific classes
  let expandableClasses = '';
  if (expandable) {
    expandableClasses = 'flex flex-col transition-all duration-300';
  }

  // Add loading state
  const loadingClasses = loading ? designSystem.microInteractions.loadingPulse : '';

  const finalClasses = `${baseClasses} ${variantClasses} ${sizeClasses} ${microInteractions} ${expandableClasses} ${loadingClasses} ${className}`;

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (loading) return;

    // Add click animation
    const card = e.currentTarget;
    card.classList.add('animate-pulse-once');

    // Remove animation class after animation completes
    setTimeout(() => {
      card.classList.remove('animate-pulse-once');
    }, 200);

    if (expandable) {
      handleExpandToggle(e);
    } else if (onClick) {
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

    if (expandable && React.isValidElement(children)) {
      // For expandable cards, expect children to be structured with header and content
      return React.cloneElement(children as React.ReactElement<any>, {
        isExpanded,
        onToggle: handleExpandToggle,
        expandIcon,
        collapseIcon,
      });
    }

    return children;
  };

  return (
    <div
      className={finalClasses}
      onClick={expandable ? handleClick : (onClick ? handleClick : undefined)}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
      aria-disabled={loading}
    >
      {renderContent()}
    </div>
  );
};

// ExpandableCardContent component for structured expandable cards
interface ExpandableCardContentProps {
  header: React.ReactNode;
  children: React.ReactNode;
  isExpanded?: boolean;
  onToggle?: () => void;
  expandIcon?: React.ReactNode;
  collapseIcon?: React.ReactNode;
}

export const ExpandableCardContent: React.FC<ExpandableCardContentProps> = ({
  header,
  children,
  isExpanded = false,
  onToggle,
  expandIcon,
  collapseIcon,
}) => {
  return (
    <>
      <div className="flex items-center justify-between">
        {header}
        {onToggle && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggle();
            }}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors"
            aria-label={isExpanded ? "Collapse" : "Expand"}
          >
            {isExpanded ? (
              collapseIcon || (
                <svg className="w-5 h-5 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              )
            ) : (
              expandIcon || (
                <svg className="w-5 h-5 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              )
            )}
          </button>
        )}
      </div>

      <div className={`transition-all duration-500 ease-in-out overflow-hidden ${
        isExpanded ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
      }`}>
        {children}
      </div>
    </>
  );
};