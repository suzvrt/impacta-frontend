import React from 'react';
import { designSystem } from '../../styles/components';

interface CheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  disabled?: boolean;
  className?: string;
  labelClassName?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'impacta' | 'navy';
}

export const Checkbox: React.FC<CheckboxProps> = ({
  id,
  checked,
  onChange,
  label,
  disabled = false,
  className = '',
  labelClassName = '',
  size = 'md',
  variant = 'default'
}) => {
  const checkboxClasses = `
    ${designSystem.checkbox.sizes[size]}
    ${designSystem.checkbox.variants[variant]}
    ${designSystem.checkbox.base}
    ${designSystem.touch.manipulation}
    ${className}
  `.trim();

  const labelClasses = `
    ${designSystem.form.label.inline}
    ${labelClassName}
  `.trim();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.checked);
  };

  return (
    <div className={designSystem.form.fieldGroup.choice}>
      <input
        type="checkbox"
        id={id}
        checked={checked}
        onChange={handleChange}
        disabled={disabled}
        className={checkboxClasses}
      />
      {label && (
        <label htmlFor={id} className={labelClasses}>
          {label}
        </label>
      )}
    </div>
  );
};
