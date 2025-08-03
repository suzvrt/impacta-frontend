import React from 'react';
import { designSystem } from '../../styles/components';

interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'accent' | 'success' | 'warning' | 'danger' | 'outline' | 'outlineDark';
  size?: 'default' | 'small' | 'large';
  type?: 'button' | 'submit' | 'reset';
  children: React.ReactNode;
  disabled?: boolean;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  title?: string;
  'aria-label'?: string;
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'default',
  type = 'button',
  children,
  disabled = false,
  onClick,
  className = '',
  title,
  'aria-label': ariaLabel,
  loading = false,
  icon,
  iconPosition = 'left',
}) => {
  // Get button styles from design system
  const getButtonStyles = () => {
    const variantStyles = designSystem.button[variant];
    const sizeStyles = size === 'small' ? designSystem.button.small : 
                      size === 'large' ? designSystem.button.large : '';
    const disabledStyles = disabled ? 'opacity-50 cursor-not-allowed' : '';
    
    // Remove text-center when icon is present to allow proper flex alignment
    const baseStyles = `${variantStyles} ${sizeStyles} ${disabledStyles}`;
    if (icon) {
      return baseStyles.replace('text-center', '');
    }
    
    return baseStyles;
  };

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || loading) {
      e.preventDefault();
      return;
    }
    
    if (onClick) {
      onClick(e);
    }
  };

  const renderContent = () => {
    if (loading) {
      return (
        <div className="flex items-center justify-center gap-2">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
          {children}
        </div>
      );
    }

    if (icon && iconPosition === 'left') {
      return (
        <div className="flex items-center justify-center gap-2">
          <span className="flex-shrink-0">{icon}</span>
          {children}
        </div>
      );
    }

    if (icon && iconPosition === 'right') {
      return (
        <div className="flex items-center justify-center gap-2">
          {children}
          <span className="flex-shrink-0">{icon}</span>
        </div>
      );
    }

    return children;
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled || loading}
      className={`${getButtonStyles()} ${className}`}
      title={title}
      aria-label={ariaLabel}
      aria-disabled={disabled || loading}
    >
      {renderContent()}
    </button>
  );
};