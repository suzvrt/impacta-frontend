import { memo } from 'react';
import { LoadingSpinner } from './LoadingSpinner';
import { BrandName } from './BrandName';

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
        <BrandName className="text-impacta-500 mb-2" />
      )}
      
      {/* Loading spinner */}
      <LoadingSpinner size={size} variant="minimal" />
      
      {/* Loading message */}
      <div className="text-center space-y-2">
        <p className="text-impacta-500/80 text-base font-medium">
          {message}
        </p>
        <div className="flex items-center justify-center space-x-1">
          <div className="w-2 h-2 bg-impacta-500/40 rounded-full animate-bounce"></div>
          <div className="w-2 h-2 bg-impacta-500/40 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
          <div className="w-2 h-2 bg-impacta-500/40 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
        </div>
      </div>
    </div>
  );

  if (variant === 'overlay') {
    return (
      <div className="fixed inset-0 bg-white/95 backdrop-blur-sm flex items-center justify-center z-[9999] transition-all duration-300">
        <div className="bg-white rounded-2xl shadow-xl border border-impacta-500/20 p-8 max-w-sm w-full mx-4 animate-fadeIn">
          {content}
        </div>
      </div>
    );
  }

  if (variant === 'page') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white rounded-2xl shadow-lg border border-impacta-500/20 p-8 max-w-sm w-full mx-4 animate-fadeIn">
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