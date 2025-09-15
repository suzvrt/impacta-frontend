import { useCallback, useMemo } from 'react';
import { z } from 'zod';
import { useProjectFormStore } from '../stores/project-form-store';
import { stepSchemas, validateStep } from '../lib/validators/project-schema';

export interface ValidationResult {
  isValid: boolean;
  errors: Record<string, string>;
  touched: Record<string, boolean>;
}

export interface UseFormValidationOptions {
  step: number;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
}

export const useFormValidation = ({ 
  step, 
  validateOnChange = false, 
  validateOnBlur = true 
}: UseFormValidationOptions) => {
  const { 
    formData, 
    errors, 
    touched, 
    setErrors, 
    setTouched 
  } = useProjectFormStore();
  
  // Get the schema for the current step
  const schema = stepSchemas[step as keyof typeof stepSchemas];
  
  // Validate current step data
  const validation = useMemo(() => {
    if (!schema) {
      return { success: false, errors: { general: 'Step inválido' } };
    }
    
    return validateStep(step, formData);
  }, [schema, step, formData]);
  
  // Check if step is valid
  const isStepValid = useMemo(() => {
    return validation.success && Object.keys(validation.errors).length === 0;
  }, [validation]);
  
  // Get field error (only if field has been touched)
  const getFieldError = useCallback((fieldName: string): string => {
    // Only show errors for fields that have been touched/interacted with
    if (!touched[fieldName]) {
      return '';
    }
    
    const storeError = errors[fieldName] || '';
    const validationError = (validation.errors && typeof validation.errors === 'object' && fieldName in validation.errors) 
      ? validation.errors[fieldName] 
      : '';
    return storeError || validationError || '';
  }, [errors, validation.errors, touched]);
  
  // Check if field is touched
  const isFieldTouched = useCallback((fieldName: string): boolean => {
    return touched[fieldName] || false;
  }, [touched]);
  
  // Mark field as touched
  const markFieldAsTouched = useCallback((fieldName: string) => {
    setTouched(fieldName, true);
  }, [setTouched]);
  
  // Validate field
  const validateField = useCallback((fieldName: string, value: any): string => {
    if (!schema) return '';
    
    try {
      // Create a partial schema for just this field
      const fieldSchema = (schema as any).pick({ [fieldName]: true });
      fieldSchema.parse({ [fieldName]: value });
      return '';
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldError = error.issues.find(issue => 
          issue.path.includes(fieldName)
        );
        return fieldError?.message || '';
      }
      return '';
    }
  }, [schema]);
  
  // Handle field change with validation
  const handleFieldChange = useCallback((
    fieldName: string, 
    value: any, 
    validate: boolean = validateOnChange
  ) => {
    // Mark field as touched when user starts interacting
    markFieldAsTouched(fieldName);
    
    // Validate field if enabled
    if (validate) {
      const fieldError = validateField(fieldName, value);
      
      // Update errors
      setErrors({
        ...errors,
        [fieldName]: fieldError
      });
    }
  }, [
    markFieldAsTouched, 
    validateField, 
    validateOnChange, 
    errors, 
    setErrors
  ]);
  
  // Handle field blur with validation
  const handleFieldBlur = useCallback((
    fieldName: string, 
    value: any, 
    validate: boolean = validateOnBlur
  ) => {
    // Mark field as touched
    markFieldAsTouched(fieldName);
    
    // Validate field if enabled
    if (validate) {
      const fieldError = validateField(fieldName, value);
      
      // Update errors
      setErrors({
        ...errors,
        [fieldName]: fieldError
      });
    }
  }, [
    markFieldAsTouched, 
    validateField, 
    validateOnBlur, 
    errors, 
    setErrors
  ]);
  
  // Clear field error
  const clearFieldError = useCallback((fieldName: string) => {
    const newErrors = { ...errors };
    delete newErrors[fieldName];
    setErrors(newErrors);
  }, [errors, setErrors]);
  
  // Clear all errors
  const clearAllErrors = useCallback(() => {
    setErrors({});
  }, [setErrors]);
  
  // Validate entire step
  const validateStepData = useCallback(() => {
    const result = validateStep(step, formData);
    setErrors(result.errors);
    return result;
  }, [step, formData, setErrors]);
  
  return {
    // Validation state
    isValid: isStepValid,
    errors: validation.errors,
    stepErrors: errors,
    
    // Field helpers
    getFieldError,
    isFieldTouched,
    markFieldAsTouched,
    validateField,
    
    // Event handlers
    handleFieldChange,
    handleFieldBlur,
    
    // Error management
    clearFieldError,
    clearAllErrors,
    validateStepData,
    
    // Schema info
    schema,
    step
  };
};
