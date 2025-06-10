// Validation utility functions
import { messages } from '../i18n/messages';

export const validateEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const validateCNPJ = (cnpj: string): boolean => {
  // Remove non-numeric characters
  const cleanCNPJ = cnpj.replace(/\D/g, '');
  
  // Check if it has 14 digits
  if (cleanCNPJ.length !== 14) return false;
  
  // Check if all digits are the same
  if (/^(\d)\1+$/.test(cleanCNPJ)) return false;
  
  // Validate CNPJ algorithm
  let sum = 0;
  let weight = 5;
  
  // First verification digit
  for (let i = 0; i < 12; i++) {
    sum += parseInt(cleanCNPJ.charAt(i)) * weight;
    weight = weight === 2 ? 9 : weight - 1;
  }
  
  let firstDigit = sum % 11;
  firstDigit = firstDigit < 2 ? 0 : 11 - firstDigit;
  
  if (parseInt(cleanCNPJ.charAt(12)) !== firstDigit) return false;
  
  // Second verification digit
  sum = 0;
  weight = 6;
  
  for (let i = 0; i < 13; i++) {
    sum += parseInt(cleanCNPJ.charAt(i)) * weight;
    weight = weight === 2 ? 9 : weight - 1;
  }
  
  let secondDigit = sum % 11;
  secondDigit = secondDigit < 2 ? 0 : 11 - secondDigit;
  
  return parseInt(cleanCNPJ.charAt(13)) === secondDigit;
};

export const formatCNPJ = (cnpj: string): string => {
  const cleanCNPJ = cnpj.replace(/\D/g, '');
  
  if (cleanCNPJ.length <= 2) return cleanCNPJ;
  if (cleanCNPJ.length <= 5) return `${cleanCNPJ.slice(0, 2)}.${cleanCNPJ.slice(2)}`;
  if (cleanCNPJ.length <= 8) return `${cleanCNPJ.slice(0, 2)}.${cleanCNPJ.slice(2, 5)}.${cleanCNPJ.slice(5)}`;
  if (cleanCNPJ.length <= 12) return `${cleanCNPJ.slice(0, 2)}.${cleanCNPJ.slice(2, 5)}.${cleanCNPJ.slice(5, 8)}/${cleanCNPJ.slice(8)}`;
  
  return `${cleanCNPJ.slice(0, 2)}.${cleanCNPJ.slice(2, 5)}.${cleanCNPJ.slice(5, 8)}/${cleanCNPJ.slice(8, 12)}-${cleanCNPJ.slice(12, 14)}`;
};

export const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = [];
  
  if (password.length < 8) {
    errors.push(messages.validation.password.minLength);
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push(messages.validation.password.uppercase);
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push(messages.validation.password.lowercase);
  }
  
  if (!/\d/.test(password)) {
    errors.push(messages.validation.password.number);
  }
  
  if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    errors.push(messages.validation.password.special);
  }
  
  return {
    isValid: errors.length === 0,
    errors
  };
};

export const validateWebsite = (url: string): boolean => {
  if (!url) return true; // Optional field
  
  try {
    const urlObj = new URL(url);
    return urlObj.protocol === 'http:' || urlObj.protocol === 'https:';
  } catch {
    return false;
  }
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export const validateMinLength = (value: string, minLength: number): boolean => {
  return value.trim().length >= minLength;
};

export const validateMaxLength = (value: string, maxLength: number): boolean => {
  return value.length <= maxLength;
};

export const validatePhone = (phone: string): boolean => {
  // Remove non-numeric characters
  const cleanPhone = phone.replace(/\D/g, '');
  
  // Brazilian phone numbers: 10 or 11 digits (with area code)
  // Format: (XX) XXXX-XXXX or (XX) 9XXXX-XXXX
  return cleanPhone.length >= 10 && cleanPhone.length <= 11;
};

export const validateZipCode = (zipCode: string): boolean => {
  // Remove non-numeric characters
  const cleanZipCode = zipCode.replace(/\D/g, '');
  
  // Brazilian ZIP code: 8 digits
  // Format: XXXXX-XXX
  return cleanZipCode.length === 8;
};

export const formatPhone = (phone: string): string => {
  const cleanPhone = phone.replace(/\D/g, '');
  
  if (cleanPhone.length <= 2) return cleanPhone;
  if (cleanPhone.length <= 6) return `(${cleanPhone.slice(0, 2)}) ${cleanPhone.slice(2)}`;
  if (cleanPhone.length <= 10) return `(${cleanPhone.slice(0, 2)}) ${cleanPhone.slice(2, 6)}-${cleanPhone.slice(6)}`;
  
  return `(${cleanPhone.slice(0, 2)}) ${cleanPhone.slice(2, 7)}-${cleanPhone.slice(7, 11)}`;
};

export const formatZipCode = (zipCode: string): string => {
  const cleanZipCode = zipCode.replace(/\D/g, '');
  
  if (cleanZipCode.length <= 5) return cleanZipCode;
  
  return `${cleanZipCode.slice(0, 5)}-${cleanZipCode.slice(5, 8)}`;
}; 