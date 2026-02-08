export const validateEmail = (email: string): boolean => {
  // Fixed: Now handles special characters and stricter TLD validation
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email);
};

export const validatePassword = (password: string): boolean => {
  return password.length >= 8;
};

export const validateRequired = (value: string): boolean => {
  return value.trim().length > 0;
};

export interface ValidationErrors {
  [key: string]: string;
}

export const getErrorMessage = (field: string, value: string): string | undefined => {
  if (!validateRequired(value)) {
    return `${field} is required`;
  }

  if (field.toLowerCase().includes('email') && !validateEmail(value)) {
    return 'Invalid email format';
  }

  if (field.toLowerCase().includes('password') && !validatePassword(value)) {
    return 'Password must be at least 8 characters';
  }

  return undefined;
};
