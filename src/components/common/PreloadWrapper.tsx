import React from 'react';
import { useInteractionPreloading } from '../../hooks/useComponentPreloader';

interface PreloadWrapperProps {
  children: React.ReactNode;
  preloadComponents: string | string[];
  strategy?: 'hover' | 'click' | 'both';
  className?: string;
}

export const PreloadWrapper: React.FC<PreloadWrapperProps> = ({
  children,
  preloadComponents,
  strategy = 'hover',
  className = '',
}) => {
  const { preloadOnHover, preloadOnClick } = useInteractionPreloading();

  // Convert to array if single string
  const componentArray = Array.isArray(preloadComponents) ? preloadComponents : [preloadComponents];

  const handleMouseEnter = () => {
    if (strategy === 'hover' || strategy === 'both') {
      componentArray.forEach(componentName => {
        preloadOnHover(componentName)();
      });
    }
  };

  const handleClick = () => {
    if (strategy === 'click' || strategy === 'both') {
      componentArray.forEach(componentName => {
        preloadOnClick(componentName)();
      });
    }
  };

  const eventHandlers = {
    ...(strategy === 'hover' || strategy === 'both' ? { onMouseEnter: handleMouseEnter } : {}),
    ...(strategy === 'click' || strategy === 'both' ? { onClick: handleClick } : {}),
  };

  return (
    <div className={className} {...eventHandlers}>
      {children}
    </div>
  );
};

export default PreloadWrapper; 