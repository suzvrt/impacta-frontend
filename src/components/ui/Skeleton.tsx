import React from 'react';
import { designSystem } from '../../styles/components';

interface SkeletonProps {
  /**
   * The shape of the skeleton
   */
  variant?: 'text' | 'rectangular' | 'circular' | 'rounded';
  
  /**
   * The size of the skeleton
   */
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'custom';
  
  /**
   * Custom width (used with size="custom")
   */
  width?: string | number;
  
  /**
   * Custom height (used with size="custom")
   */
  height?: string | number;
  
  /**
   * Animation type
   */
  animation?: 'pulse' | 'shimmer' | 'wave' | 'none';
  
  /**
   * Additional CSS classes
   */
  className?: string;
  
  /**
   * Number of lines for text skeletons
   */
  lines?: number;
  
  /**
   * Whether to show loading animation
   */
  loading?: boolean;
  
  /**
   * Content to show when not loading
   */
  children?: React.ReactNode;
}

const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'rectangular',
  size = 'md',
  width,
  height,
  animation = 'shimmer',
  className = '',
  lines = 1,
  loading = true,
  children,
}) => {
  // If not loading, render children
  if (!loading && children) {
    return <>{children}</>;
  }

  // Get size classes
  const getSizeClasses = () => {
    if (size === 'custom') {
      const widthStyle = typeof width === 'number' ? `${width}px` : width;
      const heightStyle = typeof height === 'number' ? `${height}px` : height;
      return {
        style: {
          width: widthStyle,
          height: heightStyle,
        },
      };
    }

    const sizeClasses = {
      xs: 'w-16 h-3',
      sm: 'w-24 h-4',
      md: 'w-32 h-5',
      lg: 'w-48 h-6',
      xl: 'w-64 h-8',
    };

    return { className: sizeClasses[size] };
  };

  // Get variant classes
  const getVariantClasses = () => {
    switch (variant) {
      case 'text':
        return 'rounded-sm';
      case 'circular':
        return 'rounded-full aspect-square';
      case 'rounded':
        return 'rounded-lg';
      case 'rectangular':
      default:
        return 'rounded-md';
    }
  };

  // Get animation classes
  const getAnimationClasses = () => {
    switch (animation) {
      case 'pulse':
        return 'animate-pulse';
      case 'shimmer':
        return 'animate-shimmer';
      case 'wave':
        return 'animate-wave';
      case 'none':
      default:
        return '';
    }
  };

  const sizeProps = getSizeClasses();
  const baseClasses = `
    ${designSystem.skeleton.base}
    ${getVariantClasses()}
    ${getAnimationClasses()}
    ${className}
  `;

  // Handle multiple lines for text skeletons
  if (variant === 'text' && lines > 1) {
    return (
      <div className={designSystem.skeleton.container}>
        {Array.from({ length: lines }, (_, index) => (
          <div
            key={index}
            className={`
              ${baseClasses}
              ${index === lines - 1 ? 'w-3/4' : 'w-full'}
              ${index > 0 ? 'mt-2' : ''}
            `}
            {...sizeProps}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={baseClasses}
      {...sizeProps}
    />
  );
};

export { Skeleton }; 