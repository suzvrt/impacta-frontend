import React from 'react';

interface ChoiceOption {
  value: string;
  label: string;
  description?: string;
  icon?: React.ReactNode;
}

interface ValidatedChoiceGroupProps {
  name: string;
  label?: string;
  value: string;
  options: ChoiceOption[];
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  error?: string;
  className?: string;
}

export const ValidatedChoiceGroup: React.FC<ValidatedChoiceGroupProps> = ({
  name,
  label,
  value,
  options,
  onChange,
  onBlur,
  error,
  className
}) => {
  return (
    <div className={className || ''}>
      {label && (
        <div className="mb-2">
          <label className="text-sm font-medium text-gray-700">{label}</label>
        </div>
      )}

      <div className="space-y-3">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={`flex items-center p-4 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
              value === opt.value
                ? 'border-divino-500 bg-divino-500/5'
                : 'border-divino-500/20 hover:border-divino-500/40 hover:bg-divino-500/5'
            }`}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={onChange}
              onBlur={onBlur}
              className="sr-only"
              aria-invalid={error ? 'true' : 'false'}
            />
            <div className="flex items-center space-x-3 flex-1">
              {opt.icon && <span className="text-2xl">{opt.icon}</span>}
              <div>
                <div className="font-semibold text-divino-500">{opt.label}</div>
                {opt.description && (
                  <div className="text-sm text-divino-500/70">{opt.description}</div>
                )}
              </div>
            </div>
            <div
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                value === opt.value ? 'border-divino-500 bg-divino-500' : 'border-divino-500/30'
              }`}
              aria-hidden
            >
              {value === opt.value && <div className="w-2 h-2 bg-white rounded-full" />}
            </div>
          </label>
        ))}
      </div>

      {error && (
        <div className="mt-2 text-sm text-red-600 flex items-center" role="alert" aria-live="polite">
          <svg className="w-4 h-4 mr-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}
    </div>
  );
};






























