import { useState } from 'react';

interface ProjectImagePlaceholderProps {
  src?: string;
  alt: string;
  className?: string;
  projectName?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'card' | 'hero' | 'thumbnail';
}

export const ProjectImagePlaceholder = ({
  src,
  alt,
  className = '',
  projectName,
  size = 'md',
  variant = 'card'
}: ProjectImagePlaceholderProps) => {
  const [imageError, setImageError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const handleImageLoad = () => {
    setIsLoading(false);
  };

  const handleImageError = () => {
    setImageError(true);
    setIsLoading(false);
  };

  // Generate initials from project name
  const getInitials = (name?: string) => {
    if (!name) return 'PJ';
    return name
      .split(' ')
      .map(word => word.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Size classes for different variants
  const sizeClasses = {
    sm: {
      container: 'h-32',
      icon: 'w-8 h-8',
      text: 'text-lg',
      subtext: 'text-xs'
    },
    md: {
      container: 'h-48',
      icon: 'w-12 h-12',
      text: 'text-2xl',
      subtext: 'text-sm'
    },
    lg: {
      container: 'h-64 md:h-80',
      icon: 'w-16 h-16',
      text: 'text-3xl',
      subtext: 'text-base'
    },
    xl: {
      container: 'h-80 md:h-96',
      icon: 'w-20 h-20',
      text: 'text-4xl',
      subtext: 'text-lg'
    }
  };

  // Gradient patterns for visual variety
  const gradientPatterns = [
    'bg-gradient-to-br from-primary-400 to-primary-600',
    'bg-gradient-to-br from-accent-400 to-accent-600',
    'bg-gradient-to-br from-success-400 to-success-600',
    'bg-gradient-to-br from-warning-400 to-warning-600',
    'bg-gradient-to-br from-primary-500 to-accent-500',
    'bg-gradient-to-br from-accent-500 to-success-500'
  ];

  // Select gradient based on project name hash
  const getGradientPattern = (name?: string) => {
    if (!name) return gradientPatterns[0];
    const hash = name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return gradientPatterns[hash % gradientPatterns.length];
  };

  const currentSize = sizeClasses[size];
  const currentGradient = getGradientPattern(projectName);

  // Show placeholder if no src, error, or while loading
  const showPlaceholder = !src || imageError;

  return (
    <div className={`relative overflow-hidden ${currentSize.container} ${className}`}>
      {/* Actual Image */}
      {src && !imageError && (
        <img
          src={src}
          alt={alt}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
          onLoad={handleImageLoad}
          onError={handleImageError}
          loading="lazy"
        />
      )}

      {/* Loading State */}
      {src && isLoading && !imageError && (
        <div className="absolute inset-0 bg-primary-100 animate-pulse flex items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mb-2"></div>
            <p className="text-primary-600 text-sm">Carregando...</p>
          </div>
        </div>
      )}

      {/* Placeholder Content */}
      {showPlaceholder && (
        <div className={`absolute inset-0 ${currentGradient} flex items-center justify-center`}>
          <div className="text-center text-white px-4">
            <div className="flex flex-col items-center space-y-3">
              {/* Project Icon */}
              <div className="relative">
                <div className={`${currentSize.icon} bg-white/20 rounded-lg flex items-center justify-center backdrop-blur-sm`}>
                  <svg className="w-1/2 h-1/2 text-white" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/>
                  </svg>
                </div>
                
                {/* Floating decorative elements */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-white/30 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-white/40 rounded-full animate-pulse delay-150"></div>
              </div>

              {/* Project Initials */}
              {projectName && (
                <div className={`${currentSize.text} font-bold tracking-wider`}>
                  {getInitials(projectName)}
                </div>
              )}

              {/* Placeholder Text */}
              <div className="space-y-1">
                <p className={`${currentSize.subtext} font-medium opacity-90`}>
                  {imageError ? 'Imagem não disponível' : 'Projeto'}
                </p>
                {variant === 'hero' && (
                  <p className="text-xs opacity-75">
                    {imageError ? 'Erro ao carregar imagem' : 'Carregando imagem...'}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Overlay gradient for better text readability (when image is loaded) */}
      {src && !imageError && !isLoading && variant === 'hero' && (
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 to-transparent pointer-events-none" />
      )}
    </div>
  );
};

// Alternative simple placeholder for smaller contexts
export const SimpleProjectPlaceholder = ({ 
  className = '', 
  size = 'md' 
}: { 
  className?: string; 
  size?: 'sm' | 'md' | 'lg' 
}) => {
  const sizeMap = {
    sm: 'w-16 h-16',
    md: 'w-24 h-24', 
    lg: 'w-32 h-32'
  };

  return (
    <div className={`${sizeMap[size]} bg-primary-100 rounded-lg flex items-center justify-center ${className}`}>
      <svg className="w-1/2 h-1/2 text-primary-400" fill="currentColor" viewBox="0 0 24 24">
        <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/>
      </svg>
    </div>
  );
}; 