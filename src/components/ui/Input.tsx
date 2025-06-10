import { forwardRef, ReactNode, memo } from 'react';
import { designSystem } from '../../styles/components';

interface InputProps {
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'date';
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  className?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  autoComplete?: string;
  autoFocus?: boolean;
  id?: string;
  name?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  error?: boolean;
  success?: boolean;
  fullWidth?: boolean;
  size?: 'sm' | 'md' | 'lg';
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  step?: string;
  min?: string;
  max?: string;
}

export const Input = memo(forwardRef<HTMLInputElement, InputProps>(({
  type = 'text',
  placeholder,
  value,
  onChange,
  onBlur,
  onFocus,
  className = '',
  disabled = false,
  readOnly = false,
  required = false,
  autoComplete,
  autoFocus = false,
  id,
  name,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  error = false,
  success = false,
  fullWidth = true,
  size = 'md',
  leftIcon,
  rightIcon,
  step,
  min,
  max
}, ref) => {
  const baseClasses = designSystem.input.base;
  const stateClasses = error 
    ? designSystem.input.error 
    : success 
    ? designSystem.input.success 
    : '';
  
  const sizeClasses = {
    sm: 'px-3 py-2 text-sm',
    md: 'px-4 py-3',
    lg: 'px-5 py-4 text-lg'
  };
  
  const widthClasses = fullWidth ? 'w-full' : '';
  const disabledClasses = disabled ? 'opacity-60 cursor-not-allowed' : '';
  const paddingClasses = leftIcon && rightIcon 
    ? 'pl-12 pr-12' 
    : leftIcon 
    ? 'pl-12' 
    : rightIcon 
    ? 'pr-12' 
    : sizeClasses[size];

  const inputElement = (
    <input
      ref={ref}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      onFocus={onFocus}
      disabled={disabled}
      readOnly={readOnly}
      required={required}
      autoComplete={autoComplete}
      autoFocus={autoFocus}
      id={id}
      name={name}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      step={step}
      min={min}
      max={max}
      className={`${baseClasses} ${stateClasses} ${paddingClasses} ${widthClasses} ${disabledClasses} ${className}`}
    />
  );

  if (leftIcon || rightIcon) {
    return (
      <div className={`relative ${fullWidth ? 'w-full' : ''}`}>
        {leftIcon && (
          <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-secondary-400">
            {leftIcon}
          </div>
        )}
        {inputElement}
        {rightIcon && (
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-secondary-400">
            {rightIcon}
          </div>
        )}
      </div>
    );
  }

  return inputElement;
})); 