import { forwardRef, ReactNode } from 'react';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { designSystem } from '../../styles/components';

interface SelectOption {
  value: string | number;
  label: string;
  disabled?: boolean;
}

interface SelectProps {
  options: SelectOption[];
  value?: string | number;
  onChange?: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLSelectElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLSelectElement>) => void;
  className?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
  'aria-label'?: string;
  'aria-describedby'?: string;
  error?: boolean;
  success?: boolean;
  fullWidth?: boolean;
  placeholder?: string;
  leftIcon?: ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(({
  options,
  value,
  onChange,
  onBlur,
  onFocus,
  className = '',
  disabled = false,
  required = false,
  id,
  name,
  'aria-label': ariaLabel,
  'aria-describedby': ariaDescribedBy,
  error = false,
  success = false,
  fullWidth = true,
  placeholder,
  leftIcon
}, ref) => {
  // Use the same base classes as inputs but with appearance-none and proper padding for arrow
  const baseClasses = designSystem.select.base;
  const stateClasses = error 
    ? 'border-error-300 focus:ring-error-500' 
    : success 
    ? 'border-success-300 focus:ring-success-500' 
    : '';
  
  const widthClasses = fullWidth ? 'w-full' : '';
  const disabledClasses = disabled ? 'opacity-60 cursor-not-allowed' : '';
  const paddingClasses = leftIcon ? 'pl-12' : '';

  const selectElement = (
    <select
      ref={ref}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      onFocus={onFocus}
      disabled={disabled}
      required={required}
      id={id}
      name={name}
      aria-label={ariaLabel}
      aria-describedby={ariaDescribedBy}
      className={`${baseClasses} ${stateClasses} ${paddingClasses} ${widthClasses} ${disabledClasses} ${className}`}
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
  );

  // Always wrap in relative container for custom arrow
  return (
    <div className={`relative ${fullWidth ? 'w-full' : ''}`}>
      {leftIcon && (
        <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-secondary-400 pointer-events-none">
          {leftIcon}
        </div>
      )}
      {selectElement}
      {/* Custom dropdown arrow */}
      <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center justify-center pr-3">
        <ChevronDownIcon className="h-4 w-4 text-gray-400" aria-hidden="true" />
      </div>
    </div>
  );
}); 