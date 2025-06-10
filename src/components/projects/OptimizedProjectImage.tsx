import { useImageLoader } from '../../hooks/useImageLoader';

interface OptimizedProjectImageProps {
  src?: string;
  alt: string;
  className?: string;
  projectName?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'card' | 'hero' | 'thumbnail';
  fallbackSrc?: string;
  showRetryButton?: boolean;
  onLoadComplete?: () => void;
  onError?: () => void;
}

export const OptimizedProjectImage = ({
  src,
  alt,
  className = '',
  projectName,
  size = 'md',
  variant = 'card',
  fallbackSrc,
  showRetryButton = false,
  onLoadComplete,
  onError
}: OptimizedProjectImageProps) => {
  const { isLoading, hasError, currentSrc, retry, retryCount } = useImageLoader({
    src,
    fallbackSrc,
    onLoad: onLoadComplete,
    onError,
    retryAttempts: 2,
    retryDelay: 1000
  });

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
      subtext: 'text-xs',
      button: 'text-xs px-2 py-1'
    },
    md: {
      container: 'h-48',
      icon: 'w-12 h-12',
      text: 'text-2xl',
      subtext: 'text-sm',
      button: 'text-sm px-3 py-1.5'
    },
    lg: {
      container: 'h-64 md:h-80',
      icon: 'w-16 h-16',
      text: 'text-3xl',
      subtext: 'text-base',
      button: 'text-base px-4 py-2'
    },
    xl: {
      container: 'h-80 md:h-96',
      icon: 'w-20 h-20',
      text: 'text-4xl',
      subtext: 'text-lg',
      button: 'text-lg px-5 py-2.5'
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
  const showPlaceholder = !currentSrc || hasError || isLoading;

  return (
    <div className={`relative overflow-hidden ${currentSize.container} ${className}`}>
      {/* Actual Image */}
      {currentSrc && !hasError && (
        <img
          src={currentSrc}
          alt={alt}
          className={`w-full h-full object-cover transition-opacity duration-300 ${
            isLoading ? 'opacity-0' : 'opacity-100'
          }`}
          loading="lazy"
        />
      )}

      {/* Loading State */}
      {isLoading && currentSrc && (
        <div className="absolute inset-0 bg-primary-100 animate-pulse flex items-center justify-center">
          <div className="flex flex-col items-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600 mb-2"></div>
            <p className="text-primary-600 text-sm">
              {retryCount > 0 ? `Tentativa ${retryCount + 1}...` : 'Carregando...'}
            </p>
          </div>
        </div>
      )}

      {/* Placeholder Content */}
      {showPlaceholder && !isLoading && (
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
                  {hasError ? 'Imagem não disponível' : 'Projeto'}
                </p>
                {variant === 'hero' && (
                  <p className="text-xs opacity-75">
                    {hasError 
                      ? `Erro ao carregar${retryCount > 0 ? ` (${retryCount} tentativas)` : ''}` 
                      : 'Sem imagem disponível'
                    }
                  </p>
                )}
              </div>

              {/* Retry Button */}
              {hasError && showRetryButton && src && (
                <button
                  onClick={retry}
                  className={`
                    ${currentSize.button} bg-white/20 hover:bg-white/30 
                    rounded-lg font-medium transition-colors duration-200
                    border border-white/30 hover:border-white/50
                  `}
                >
                  Tentar novamente
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Overlay gradient for better text readability (when image is loaded) */}
      {currentSrc && !hasError && !isLoading && variant === 'hero' && (
        <div className="absolute inset-0 bg-gradient-to-t from-primary-900/90 to-transparent pointer-events-none" />
      )}

      {/* Performance indicator (development only) */}
      {import.meta.env.DEV && retryCount > 0 && (
        <div className="absolute top-2 right-2 bg-warning-500 text-white text-xs px-2 py-1 rounded">
          Retry: {retryCount}
        </div>
      )}
    </div>
  );
}; 