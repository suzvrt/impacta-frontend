import React, { ChangeEvent, forwardRef } from 'react';
import { designSystem } from '../../styles/components';

interface InputProps {
  variant?: 'default' | 'error' | 'success' | 'dark';
  size?: 'default' | 'large';
  label?: string;
  placeholder?: string;
  value?: string;
  type?: string;
  disabled?: boolean;
  helperText?: string;
  required?: boolean;
  className?: string;
  id?: string;
  name?: string;
  step?: string;
  min?: string | number;
  max?: string | number;
  readOnly?: boolean;
  error?: boolean;
  autoComplete?: string;
  leftIcon?: React.ReactElement;
  rightIcon?: React.ReactElement;
  'aria-describedby'?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({
  variant = 'default',
  size = 'default',
  label,
  placeholder,
  value,
  type = 'text',
  disabled = false,
  helperText,
  required = false,
  className = '',
  id,
  name,
  step,
  min,
  max,
  readOnly = false,
  error = false,
  autoComplete,
  leftIcon,
  rightIcon,
  'aria-describedby': ariaDescribedBy,
  onChange,
}, ref) => {
  // Get base classes
  let baseClasses = designSystem.input.base;
  
  // Apply variant classes
  if (error || variant === 'error') {
    baseClasses += ` ${designSystem.input.error}`;
  } else if (variant === 'success') {
    baseClasses += ` ${designSystem.input.success}`;
  } else if (variant === 'dark') {
    baseClasses += ` ${designSystem.input.dark}`;
  }
  
  // Apply size classes
  if (size === 'large') {
    baseClasses += ` ${designSystem.input.large}`;
  }

  // Add micro-interactions and touch optimizations
  baseClasses += ` ${designSystem.microInteractions.inputFocus}`;
  baseClasses += ` ${designSystem.touchOptimization.touchMinimum}`;
  baseClasses += ` touch-manipulation`;

  // Responsive compaction on mobile (smaller height/radius on xs)
  baseClasses += ' rounded-lg sm:rounded-xl py-3 sm:py-4 min-h-[40px] sm:min-h-[48px]';

  // Adjust padding for icons
  if (leftIcon) {
    baseClasses += ' pl-12';
  }
  if (rightIcon) {
    baseClasses += ' pr-12';
  }

  const inputId = id || name || 'input';

  return (
    <div className="w-full">
      {label && (
        <label 
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {leftIcon}
          </div>
        )}
        
        <input
          ref={ref}
          id={inputId}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          readOnly={readOnly}
          step={step}
          min={min}
          max={max}
          autoComplete={autoComplete}
          aria-describedby={ariaDescribedBy}
          className={`${baseClasses} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        />
        
        {rightIcon && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {rightIcon}
          </div>
        )}
      </div>
      
      {helperText && (
        <p 
          className={`mt-2 text-sm ${error || variant === 'error' ? 'text-red-600' : 'text-gray-500'}`}
          id={ariaDescribedBy}
        >
          {helperText}
        </p>
      )}
    </div>
  );
}); 

Input.displayName = 'Input';

export default Input;