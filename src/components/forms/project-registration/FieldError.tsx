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
    <p className="text-sm text-error-600 mt-1">
      {errors[field]}
    </p>
  );
}); 