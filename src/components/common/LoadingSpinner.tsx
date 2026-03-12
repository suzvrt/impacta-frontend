import { memo } from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'default' | 'minimal' | 'overlay' | 'page';
  message?: string;
  fullScreen?: boolean;
}

export const LoadingSpinner = memo(({ 
  size = 'md', 
  variant = 'default',
  message,
  fullScreen = false 
}: LoadingSpinnerProps) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-8 w-8', 
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  const spinnerElement = (
    <div className="flex flex-col items-center justify-center space-y-4">
      {/* Main spinner */}
      <div className="relative">
        <div className={`animate-spin rounded-full border-4 border-impacta-500/20 border-t-impacta-500 ${sizeClasses[size]}`}></div>
        {/* Inner pulse animation */}
        <div className={`absolute inset-0 rounded-full bg-impacta-500/10 animate-pulse ${sizeClasses[size]}`}></div>
      </div>
      
      {/* Loading message */}
      {message && (
        <div className="text-center">
          <p className="text-impacta-500/80 text-sm font-medium animate-pulse">
            {message}
          </p>
        </div>
      )}
    </div>
  );

  // Fullscreen overlay variant
  if (fullScreen || variant === 'overlay') {
    return (
      <div className="fixed inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center z-[9999] transition-all duration-300">
        <div className="bg-white rounded-2xl shadow-xl border border-impacta-500/20 p-8 max-w-sm w-full mx-4">
          {spinnerElement}
        </div>
      </div>
    );
  }

  // Page-level loading variant
  if (variant === 'page') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white rounded-2xl shadow-lg border border-impacta-500/20 p-8 max-w-sm w-full mx-4">
          {spinnerElement}
        </div>
      </div>
    );
  }

  // Minimal inline variant
  if (variant === 'minimal') {
    return (
      <div className={`animate-spin rounded-full border-2 border-impacta-500/20 border-t-impacta-500 ${sizeClasses[size]}`}></div>
    );
  }

  // Default variant with container
  return (
    <div className="flex items-center justify-center p-6">
      {spinnerElement}
    </div>
  );
});

LoadingSpinner.displayName = 'LoadingSpinner'; 