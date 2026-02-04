export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidId = (id: string): boolean => {
  return /^[0-9a-fA-F]{24}$/.test(id) || /^\d+$/.test(id);
};

export const sanitizeString = (input: string): string => {
  return input.trim().replace(/[<>]/g, '');
};

export const validateRequired = (value: unknown, fieldName: string): void => {
  if (value === undefined || value === null || value === '') {
    throw new Error(`${fieldName} is required`);
  }
};

export const validateUserProfile = (profile: {
  name: string;
  email: string;
}): { valid: boolean; errors: string[] } => {
  const errors: string[] = [];

  if (!profile.name || profile.name.length < 2) {
    errors.push('Name must be at least 2 characters');
  }

  if (!isValidEmail(profile.email)) {
    errors.push('Invalid email format');
  }

  return {
    valid: errors.length === 0,
    errors,
  };
};
