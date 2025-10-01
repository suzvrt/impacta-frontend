import { useCallback, useMemo, useState } from 'react';

export interface ValidationErrors {
  [key: string]: string;
}

export interface UseAdminFormValidationOptions {
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
}

export const useAdminFormValidation = (options: UseAdminFormValidationOptions = {}) => {
  const { validateOnChange = false, validateOnBlur = true } = options;
  
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});

  // Company validation rules
  const validateCompanyField = useCallback((field: string, value: any): string => {
    switch (field) {
      case 'name':
        if (!value || value.trim().length === 0) {
          return 'Nome da empresa é obrigatório';
        }
        if (value.trim().length < 3) {
          return 'Nome deve ter pelo menos 3 caracteres';
        }
        if (value.trim().length > 255) {
          return 'Nome deve ter no máximo 255 caracteres';
        }
        break;

      case 'cnpj':
        if (!value || value.trim().length === 0) {
          return 'CNPJ é obrigatório';
        }
        // Remove formatting
        const cleanCnpj = value.replace(/[^\d]/g, '');
        if (cleanCnpj.length !== 14) {
          return 'CNPJ deve ter 14 dígitos';
        }
        // Basic CNPJ validation
        if (!isValidCNPJ(cleanCnpj)) {
          return 'CNPJ inválido';
        }
        break;

      case 'description':
        if (!value || value.trim().length === 0) {
          return 'Descrição é obrigatória';
        }
        if (value.trim().length < 50) {
          return 'Descrição deve ter pelo menos 50 caracteres';
        }
        if (value.trim().length > 1000) {
          return 'Descrição deve ter no máximo 1000 caracteres';
        }
        break;

      case 'foundedAt':
        if (!value) {
          return 'Data de fundação é obrigatória';
        }
        const foundedDate = new Date(value);
        const today = new Date();
        if (foundedDate > today) {
          return 'Data de fundação não pode ser no futuro';
        }
        const minDate = new Date();
        minDate.setFullYear(today.getFullYear() - 200);
        if (foundedDate < minDate) {
          return 'Data de fundação muito antiga';
        }
        break;

      case 'website':
        if (value && value.trim().length > 0) {
          const urlPattern = /^https?:\/\/.+\..+/;
          if (!urlPattern.test(value)) {
            return 'Website deve ser uma URL válida (ex: https://exemplo.com)';
          }
        }
        break;

      case 'category':
        if (!value) {
          return 'Categoria é obrigatória para empresas beneficiárias';
        }
        const validCategories = ['ngo', 'social_enterprise', 'cooperative', 'other'];
        if (!validCategories.includes(value)) {
          return 'Categoria inválida';
        }
        break;

      case 'sector':
        if (value && value.trim().length > 100) {
          return 'Setor deve ter no máximo 100 caracteres';
        }
        break;

      case 'companyEmail':
        if (value && value.trim().length > 0) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(value)) {
            return 'E-mail inválido';
          }
        }
        break;

      case 'phone':
        if (value && value.trim().length > 20) {
          return 'Telefone deve ter no máximo 20 caracteres';
        }
        break;

      case 'zipCode':
        if (value && value.trim().length > 0) {
          const cleanZipCode = value.replace(/[^\d]/g, '');
          if (cleanZipCode.length !== 8) {
            return 'CEP deve ter 8 dígitos';
          }
        }
        break;

      case 'state':
        if (value && value.trim().length > 2) {
          return 'Estado deve ter no máximo 2 caracteres';
        }
        break;

      case 'city':
        if (value && value.trim().length > 100) {
          return 'Cidade deve ter no máximo 100 caracteres';
        }
        break;

      case 'country':
        if (value && value.trim().length > 100) {
          return 'País deve ter no máximo 100 caracteres';
        }
        break;

      default:
        break;
    }
    return '';
  }, []);

  // User validation rules
  const validateUserField = useCallback((field: string, value: any): string => {
    switch (field) {
      case 'name':
        if (!value || value.trim().length === 0) {
          return 'Nome é obrigatório';
        }
        if (value.trim().length < 2) {
          return 'Nome deve ter pelo menos 2 caracteres';
        }
        if (value.trim().length > 255) {
          return 'Nome deve ter no máximo 255 caracteres';
        }
        break;

      case 'email':
        if (!value || value.trim().length === 0) {
          return 'E-mail é obrigatório';
        }
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(value)) {
          return 'E-mail inválido';
        }
        if (value.length > 255) {
          return 'E-mail deve ter no máximo 255 caracteres';
        }
        break;

      case 'role':
        if (!value) {
          return 'Papel é obrigatório';
        }
        const validRoles = ['admin', 'super_admin'];
        if (!validRoles.includes(value)) {
          return 'Papel inválido';
        }
        break;

      default:
        break;
    }
    return '';
  }, []);

  // CNPJ validation algorithm
  const isValidCNPJ = (cnpj: string): boolean => {
    if (cnpj.length !== 14) return false;
    
    // Check if all digits are the same
    if (/^(\d)\1+$/.test(cnpj)) return false;
    
    // Calculate first check digit
    let sum = 0;
    let weight = 5;
    for (let i = 0; i < 12; i++) {
      sum += parseInt(cnpj[i]) * weight;
      weight = weight === 2 ? 9 : weight - 1;
    }
    const firstDigit = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    
    if (parseInt(cnpj[12]) !== firstDigit) return false;
    
    // Calculate second check digit
    sum = 0;
    weight = 6;
    for (let i = 0; i < 13; i++) {
      sum += parseInt(cnpj[i]) * weight;
      weight = weight === 2 ? 9 : weight - 1;
    }
    const secondDigit = sum % 11 < 2 ? 0 : 11 - (sum % 11);
    
    return parseInt(cnpj[13]) === secondDigit;
  };

  // Get field error (only if field has been touched)
  const getFieldError = useCallback((fieldName: string): string => {
    if (!touched[fieldName]) {
      return '';
    }
    return errors[fieldName] || '';
  }, [errors, touched]);

  // Check if field is touched
  const isFieldTouched = useCallback((fieldName: string): boolean => {
    return touched[fieldName] || false;
  }, [touched]);

  // Mark field as touched
  const markFieldAsTouched = useCallback((fieldName: string) => {
    setTouched(prev => ({ ...prev, [fieldName]: true }));
  }, []);

  // Validate field
  const validateField = useCallback((
    fieldName: string, 
    value: any, 
    formType: 'company' | 'user' = 'company'
  ): string => {
    const validator = formType === 'company' ? validateCompanyField : validateUserField;
    return validator(fieldName, value);
  }, [validateCompanyField, validateUserField]);

  // Handle field change with validation
  const handleFieldChange = useCallback((
    fieldName: string, 
    value: any, 
    formType: 'company' | 'user' = 'company',
    validate: boolean = validateOnChange
  ) => {
    markFieldAsTouched(fieldName);
    
    if (validate) {
      const fieldError = validateField(fieldName, value, formType);
      setErrors(prev => ({ ...prev, [fieldName]: fieldError }));
    }
  }, [markFieldAsTouched, validateField, validateOnChange]);

  // Handle field blur with validation
  const handleFieldBlur = useCallback((
    fieldName: string, 
    value: any, 
    formType: 'company' | 'user' = 'company',
    validate: boolean = validateOnBlur
  ) => {
    markFieldAsTouched(fieldName);
    
    if (validate) {
      const fieldError = validateField(fieldName, value, formType);
      setErrors(prev => ({ ...prev, [fieldName]: fieldError }));
    }
  }, [markFieldAsTouched, validateField, validateOnBlur]);

  // Clear field error
  const clearFieldError = useCallback((fieldName: string) => {
    setErrors(prev => {
      const newErrors = { ...prev };
      delete newErrors[fieldName];
      return newErrors;
    });
  }, []);

  // Clear all errors
  const clearAllErrors = useCallback(() => {
    setErrors({});
    setTouched({});
  }, []);

  // Validate entire form
  const validateForm = useCallback((
    formData: Record<string, any>, 
    formType: 'company' | 'user' = 'company'
  ) => {
    const newErrors: ValidationErrors = {};
    const fieldsToValidate = formType === 'company' 
      ? ['name', 'cnpj', 'description', 'foundedAt', 'website', 'category', 'sector', 'companyEmail', 'phone', 'zipCode', 'state', 'city', 'country']
      : ['name', 'email', 'role'];

    fieldsToValidate.forEach(field => {
      const error = validateField(field, formData[field], formType);
      if (error) {
        newErrors[field] = error;
      }
    });

    setErrors(newErrors);
    return {
      isValid: Object.keys(newErrors).length === 0,
      errors: newErrors
    };
  }, [validateField]);

  // Check if form is valid
  const isFormValid = useMemo(() => {
    return Object.keys(errors).length === 0;
  }, [errors]);

  return {
    // Validation state
    errors,
    touched,
    isFormValid,
    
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
    validateForm,
    
    // Validation functions
    validateCompanyField,
    validateUserField
  };
};
