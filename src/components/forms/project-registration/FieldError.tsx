import { memo } from 'react';

interface FieldErrorProps {
  field: string;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
}

export const FieldError = memo(({ field, errors, touched }: FieldErrorProps) => {
  if (!touched[field] || !errors[field]) {
    return null;
  }

  return (
    <div className="flex items-center space-x-1 mt-1">
      <svg className="h-4 w-4 text-error-500 flex-shrink-0" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
      </svg>
      <p className="text-sm text-error-600 font-medium">
        {errors[field]}
      </p>
    </div>
  );
}); 