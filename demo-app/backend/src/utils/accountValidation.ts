import { isValidEmail } from './validation';

export interface AccountValidationResult {
  isValid: boolean;
  errors: string[];
}

export const validateAccount = (data: {
  name?: string;
  email?: string;
}): AccountValidationResult => {
  const errors: string[] = [];

  if (!data.name || data.name.trim().length === 0) {
    errors.push('Account name is required');
  }

  if (!data.email || data.email.trim().length === 0) {
    errors.push('Account email is required');
  } else if (!isValidEmail(data.email)) {
    errors.push('Invalid email format');
  }

  if (data.name && data.name.length > 100) {
    errors.push('Account name must be less than 100 characters');
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const sanitizeAccountData = (data: {
  name: string;
  email: string;
}): { name: string; email: string } => {
  return {
    name: data.name.trim(),
    email: data.email.trim().toLowerCase(),
  };
};
