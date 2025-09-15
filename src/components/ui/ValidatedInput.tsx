import React, { forwardRef, useMemo } from 'react';
import { designSystem } from '../../styles/components';

interface ValidatedInputProps {
  // Basic input props
  label?: string;
  placeholder?: string;
  value?: string;
  type?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  id?: string;
  name?: string;
  step?: string;
  min?: string | number;
  max?: string | number;
  readOnly?: boolean;
  autoComplete?: string;
  leftIcon?: React.ReactElement;
  rightIcon?: React.ReactElement;
  rows?: number;
  maxLength?: number;
  
  // Validation props
  error?: string;
  helperText?: string;
  showCharCount?: boolean;
  minLength?: number;
  
  // Event handlers
  onChange?: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  
  // Accessibility
  'aria-describedby'?: string;
  'aria-label'?: string;
}

export const ValidatedInput = forwardRef<
  HTMLInputElement | HTMLTextAreaElement,
  ValidatedInputProps
>(({
  label,
  placeholder,
  value = '',
  type = 'text',
  disabled = false,
  required = false,
  className = '',
  id,
  name,
  step,
  min,
  max,
  readOnly = false,
  autoComplete,
  leftIcon,
  rightIcon,
  rows,
  maxLength,
  error,
  helperText,
  showCharCount = false,
  minLength,
  onChange,
  onBlur,
  onFocus,
  'aria-describedby': ariaDescribedBy,
  'aria-label': ariaLabel,
}, ref) => {
  // Determine if this is a textarea
  const isTextarea = type === 'textarea' || rows !== undefined;
  
  // Generate unique ID
  const inputId = id || name || `input-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = `${inputId}-error`;
  const helperId = `${inputId}-helper`;
  const charCountId = `${inputId}-char-count`;
  
  // Build aria-describedby
  const describedBy = useMemo(() => {
    const ids = [];
    if (error) ids.push(errorId);
    if (helperText && !error) ids.push(helperId);
    if (showCharCount) ids.push(charCountId);
    return ids.length > 0 ? ids.join(' ') : undefined;
  }, [error, helperText, showCharCount, errorId, helperId, charCountId]);
  
  // Character count
  const charCount = value.length;
  const showCharCounter = showCharCount && (maxLength || minLength);
  
  // Get base classes for input/textarea
  const getBaseClasses = () => {
    let baseClasses = designSystem.input.base;
    
    // Apply error state
    if (error) {
      baseClasses += ` ${designSystem.input.error}`;
    }
    
    // Add micro-interactions and touch optimizations
    baseClasses += ` ${designSystem.microInteractions.inputFocus}`;
    baseClasses += ` ${designSystem.touchOptimization.touchMinimum}`;
    baseClasses += ` touch-manipulation`;
    
    // Responsive compaction on mobile
    baseClasses += ' rounded-lg sm:rounded-xl py-3 sm:py-4 min-h-[40px] sm:min-h-[48px]';
    
    // Adjust padding for icons
    if (leftIcon) {
      baseClasses += ' pl-12';
    }
    if (rightIcon) {
      baseClasses += ' pr-12';
    }
    
    return baseClasses;
  };
  
  const baseClasses = getBaseClasses();
  
  // Common props for both input and textarea
  const commonProps = {
    id: inputId,
    name,
    value,
    onChange,
    onBlur,
    onFocus,
    placeholder,
    disabled,
    required,
    readOnly,
    autoComplete,
    'aria-describedby': describedBy || ariaDescribedBy,
    'aria-label': ariaLabel,
    className: `${baseClasses} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`,
  };
  
  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <label 
          htmlFor={inputId}
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      {/* Input/Textarea Container */}
      <div className="relative">
        {/* Left Icon */}
        {leftIcon && (
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {leftIcon}
          </div>
        )}
        
        {/* Input or Textarea */}
        {isTextarea ? (
          <textarea
            ref={ref as React.Ref<HTMLTextAreaElement>}
            {...commonProps}
            rows={rows || 4}
            maxLength={maxLength}
            className={`${commonProps.className} resize-vertical`}
            aria-invalid={error ? 'true' : 'false'}
          />
        ) : (
          <input
            ref={ref as React.Ref<HTMLInputElement>}
            {...commonProps}
            type={type}
            step={step}
            min={min}
            max={max}
            aria-invalid={error ? 'true' : 'false'}
          />
        )}
        
        {/* Right Icon */}
        {rightIcon && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400">
            {rightIcon}
          </div>
        )}
      </div>
      
      {/* Character Counter and Error Message */}
      <div className="mt-1 flex justify-between items-start">
        {/* Left side - Error or Helper Text */}
        <div className="flex-1">
          {error && (
            <p 
              id={errorId}
              className="text-sm text-red-600 flex items-center"
              role="alert"
              aria-live="polite"
            >
              <svg 
                className="w-4 h-4 mr-1 flex-shrink-0" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
                />
              </svg>
              {error}
            </p>
          )}
          
          {helperText && !error && (
            <p 
              id={helperId}
              className="text-sm text-gray-500"
            >
              {helperText}
            </p>
          )}
        </div>
        
        {/* Right side - Character Counter */}
        {showCharCounter && (
          <div 
            id={charCountId}
            className="text-xs text-gray-500 ml-4 flex-shrink-0"
          >
            {charCount}
            {maxLength && `/${maxLength}`}
            {minLength && !maxLength && ` (mín. ${minLength})`}
          </div>
        )}
      </div>
    </div>
  );
});

ValidatedInput.displayName = 'ValidatedInput';

export default ValidatedInput;
