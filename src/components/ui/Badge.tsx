import { ReactNode } from 'react';
import { designSystem } from '../../styles/components';

interface BadgeProps {
  children: ReactNode;
  variant?: 'success' | 'warning' | 'error' | 'info' | 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Badge = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '' 
}: BadgeProps) => {
  const baseClasses = designSystem.badge.base;
  const variantClasses = designSystem.badge[variant];
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base'
  };
  
  return (
    <span className={`${baseClasses} ${variantClasses} ${sizeClasses[size]} ${className}`}>
      {children}
    </span>
  );
}; 