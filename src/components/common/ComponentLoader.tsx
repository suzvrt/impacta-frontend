import { memo } from 'react';
import { LoadingSpinner } from './LoadingSpinner';

interface ComponentLoaderProps {
  message?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'minimal' | 'skeleton';
  height?: 'auto' | 'sm' | 'md' | 'lg' | 'xl';
  showMessage?: boolean;
  className?: string;
}

export const ComponentLoader = memo(({ 
  message = 'Carregando...', 
  size = 'md',
  variant = 'default',
  height = 'auto',
  showMessage = true,
  className = ''
}: ComponentLoaderProps) => {
  const heightClasses = {
    auto: '',
    sm: 'h-24',
    md: 'h-32',
    lg: 'h-48',
    xl: 'h-64'
  };

  const containerClasses = `
    flex items-center justify-center
    ${heightClasses[height]}
    ${className}
  `.trim();

  // Skeleton loading variant
  if (variant === 'skeleton') {
    return (
      <div className={containerClasses}>
        <div className="w-full space-y-3 animate-pulse">
          <div className="h-4 bg-impacta-500/10 rounded-lg w-3/4"></div>
          <div className="h-4 bg-impacta-500/10 rounded-lg w-1/2"></div>
          <div className="h-4 bg-impacta-500/10 rounded-lg w-5/6"></div>
        </div>
      </div>
    );
  }

  // Minimal loading variant
  if (variant === 'minimal') {
    return (
      <div className={containerClasses}>
        <LoadingSpinner size={size} variant="minimal" />
      </div>
    );
  }

  // Default loading variant with message
  return (
    <div className={containerClasses}>
      <div className="flex flex-col items-center justify-center space-y-3">
        <LoadingSpinner size={size} variant="minimal" />
        {showMessage && (
          <p className="text-impacta-500/70 text-sm font-medium text-center">
            {message}
          </p>
        )}
      </div>
    </div>
  );
});

ComponentLoader.displayName = 'ComponentLoader'; 