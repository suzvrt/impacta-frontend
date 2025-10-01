import React, { forwardRef } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { designSystem } from '../../styles/components';

interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface ValidatedSelectProps {
  // Basic select props
  label?: string;
  value?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  id?: string;
  name?: string;
  
  // Options
  options: SelectOption[];
  placeholder?: string;
  
  // Validation props
  error?: string;
  helperText?: string;
  
  // Event handlers
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLSelectElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLSelectElement>) => void;
  
  // Accessibility
  'aria-describedby'?: string;
  'aria-label'?: string;
}

export const ValidatedSelect = forwardRef<HTMLSelectElement, ValidatedSelectProps>(({
  label,
  value = '',
  disabled = false,
  required = false,
  className = '',
  id,
  name,
  options,
  placeholder,
  error,
  helperText,
  onChange,
  onBlur,
  onFocus,
  'aria-describedby': ariaDescribedBy,
  'aria-label': ariaLabel,
}, ref) => {
  // Generate unique ID
  const selectId = id || name || `select-${Math.random().toString(36).substr(2, 9)}`;
  const errorId = `${selectId}-error`;
  const helperId = `${selectId}-helper`;
  
  // Build aria-describedby
  const describedBy = [error && errorId, helperText && !error && helperId]
    .filter(Boolean)
    .join(' ') || undefined;
  
  // Get base classes
  const getBaseClasses = () => {
    let baseClasses = designSystem.select.base;
    
    // Apply error state
    if (error) {
      baseClasses = baseClasses.replace('border-gray-300', 'border-red-300');
      baseClasses = baseClasses.replace('focus:ring-navy-500', 'focus:ring-red-500');
      baseClasses = baseClasses.replace('focus:border-navy-500', 'focus:border-red-300');
    }
    
    return baseClasses;
  };
  
  const baseClasses = getBaseClasses();
  
  return (
    <div className="w-full">
      {/* Label */}
      {label && (
        <label 
          htmlFor={selectId}
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      
      {/* Select with custom arrow */}
      <div className="relative">
        <select
          ref={ref}
          id={selectId}
          name={name}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          onFocus={onFocus}
          disabled={disabled}
          required={required}
          aria-describedby={describedBy || ariaDescribedBy}
          aria-label={ariaLabel}
          aria-invalid={error ? 'true' : 'false'}
          className={`${baseClasses} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {placeholder && (
            <option value="" disabled>
              {placeholder}
            </option>
          )}
          {options.map((option) => (
            <option 
              key={option.value} 
              value={option.value}
              disabled={option.disabled}
            >
              {option.label}
            </option>
          ))}
        </select>
        
        {/* Custom dropdown arrow */}
        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3">
          <ChevronDownIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
        </div>
      </div>
      
      {/* Error Message and Helper Text */}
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
      </div>
    </div>
  );
});

ValidatedSelect.displayName = 'ValidatedSelect';

export default ValidatedSelect;
