import { ReactNode, memo } from 'react';
import { designSystem } from '../../styles/components';

interface CardProps {
  children: ReactNode;
  variant?: 'default' | 'solid' | 'gradient' | 'accent' | 'elevated';
  interactive?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Card = memo(({ 
  children, 
  variant = 'default',
  interactive = false, 
  size = 'md', 
  className = '' 
}: CardProps) => {
  const baseClasses = variant === 'elevated' ? designSystem.card.elevated : designSystem.card.base;
  const variantClasses = variant !== 'default' && variant !== 'elevated' ? designSystem.card.variants[variant] : '';
  const interactiveClasses = interactive ? designSystem.card.interactive : '';
  const paddingClasses = designSystem.card.padding[size];
  
  return (
    <div className={`${baseClasses} ${variantClasses} ${interactiveClasses} ${paddingClasses} ${className}`}>
      {children}
    </div>
  );
});