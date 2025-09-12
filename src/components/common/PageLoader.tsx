import { memo } from 'react';
import { LoadingSpinner } from './LoadingSpinner';

interface PageLoaderProps {
  message?: string;
  variant?: 'overlay' | 'page' | 'minimal';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showLogo?: boolean;
}

export const PageLoader = memo(({ 
  message = 'Carregando...', 
  variant = 'overlay',
  size = 'lg',
  showLogo = true 
}: PageLoaderProps) => {
  const content = (
    <div className="flex flex-col items-center justify-center space-y-6">
      {/* Logo or brand element */}
      {showLogo && (
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-divino-500 flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-white"></div>
          </div>
          <span className="text-xl font-bold text-divino-500">É Divino</span>
        </div>
      )}
      
      {/* Loading spinner */}
      <LoadingSpinner size={size} variant="minimal" />
      
      {/* Loading message */}
      <div className="text-center space-y-2">
        <p className="text-divino-500/80 text-base font-medium">
          {message}
        </p>
        <div className="flex items-center justify-center space-x-1">
          <div className="w-2 h-2 bg-divino-500/40 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-divino-500/40 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-divino-500/40 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    </div>
  );

  if (variant === 'overlay') {
    return (
      <div className="fixed inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center z-[9999] transition-all duration-300">
        <div className="bg-white rounded-2xl shadow-xl border border-divino-500/20 p-8 max-w-sm w-full mx-4 animate-fadeIn">
          {content}
        </div>
      </div>
    );
  }

  if (variant === 'page') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white rounded-2xl shadow-lg border border-divino-500/20 p-8 max-w-sm w-full mx-4 animate-fadeIn">
          {content}
        </div>
      </div>
    );
  }

  // Minimal variant
  return (
    <div className="flex items-center justify-center p-8">
      {content}
    </div>
  );
});

PageLoader.displayName = 'PageLoader'; 