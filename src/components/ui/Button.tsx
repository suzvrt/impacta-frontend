import { ReactNode, memo, MouseEvent } from 'react';
import { designSystem } from '../../styles/components';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'tertiary' | 'ghost' | 'outline' | 'accent' | 'success' | 'warning' | 'danger';
  size?: 'small' | 'large';
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}

export const Button = memo(({ 
  children, 
  variant = 'primary',
  size,
  onClick, 
  className = '',
  disabled = false,
  type = 'button',
  fullWidth = false
}: ButtonProps) => {
  // Use design system button classes
  const baseClasses = designSystem.button[variant];
  const sizeClasses = size ? designSystem.button[size] : '';
  const disabledClasses = disabled ? 'opacity-50 cursor-not-allowed' : '';
  const widthClasses = fullWidth ? 'w-full' : '';
  
  return (
    <button 
      type={type}
      className={`${baseClasses} ${sizeClasses} ${disabledClasses} ${widthClasses} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
});