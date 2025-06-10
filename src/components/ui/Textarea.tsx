import { forwardRef } from 'react';
import { designSystem } from '../../styles/components';

interface TextareaProps {
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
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
  rows?: number;
  maxLength?: number;
  resize?: 'none' | 'both' | 'horizontal' | 'vertical';
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(({
  placeholder,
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
  rows = 4,
  maxLength,
  resize = 'vertical'
}, ref) => {
  const baseClasses = designSystem.input.base;
  const stateClasses = error 
    ? designSystem.input.error 
    : success 
    ? designSystem.input.success 
    : '';
  
  const widthClasses = fullWidth ? 'w-full' : '';
  const disabledClasses = disabled ? 'opacity-60 cursor-not-allowed' : '';
  const resizeClasses = `resize-${resize}`;

  return (
    <textarea
      ref={ref}
      placeholder={placeholder}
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
      rows={rows}
      maxLength={maxLength}
      className={`${baseClasses} ${stateClasses} ${widthClasses} ${disabledClasses} ${resizeClasses} ${className}`}
    />
  );
}); 