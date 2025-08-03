import React from 'react';
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  XCircleIcon, 
  InformationCircleIcon,
  XMarkIcon 
} from '@heroicons/react/24/solid';

interface AlertProps {
  children: React.ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'error';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onDismiss?: () => void;
  icon?: React.ReactNode;
  title?: string;
}

export const Alert = ({ 
  children, 
  variant = 'info',
  size = 'md',
  className = '',
  onDismiss,
  icon,
  title
}: AlertProps) => {
  const baseClasses = 'rounded-xl border flex items-start gap-3 transition-all duration-200';
  
  const variantClasses = {
    info: 'bg-accent-50 border-accent-200 text-accent-900',
    success: 'bg-success-50 border-success-200 text-success-900',
    warning: 'bg-warning-50 border-warning-200 text-warning-900',
    error: 'bg-error-50 border-error-200 text-error-900'
  };
  
  const iconClasses = {
    info: 'text-accent-500',
    success: 'text-success-500',
    warning: 'text-warning-500',
    error: 'text-error-500'
  };
  
  const sizeClasses = {
    sm: 'p-3 text-sm',
    md: 'p-4',
    lg: 'p-6 text-lg'
  };

  const defaultIcons = {
    success: (
      <CheckCircleIcon className="w-5 h-5 flex-shrink-0 mt-0.5 text-green-600" />
    ),
    warning: (
      <ExclamationTriangleIcon className="w-5 h-5 flex-shrink-0 mt-0.5 text-amber-600" />
    ),
    info: (
      <InformationCircleIcon className="w-5 h-5 flex-shrink-0 mt-0.5 text-blue-600" />
    ),
    error: (
      <XCircleIcon className="w-5 h-5 flex-shrink-0 mt-0.5 text-red-600" />
    )
  };

  const currentIcon = icon || defaultIcons[variant];

  return (
    <div className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}>
      <div className={iconClasses[variant]}>
        {currentIcon}
      </div>
      <div className="flex-1 min-w-0">
        {title && (
          <h4 className="font-semibold mb-1">{title}</h4>
        )}
        <div className="leading-relaxed">
          {children}
        </div>
      </div>
      {onDismiss && (
        <button
          onClick={onDismiss}
          className={`${iconClasses[variant]} hover:opacity-70 transition-opacity flex-shrink-0 ml-2`}
          aria-label="Dismiss"
        >
          <XMarkIcon className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}; 