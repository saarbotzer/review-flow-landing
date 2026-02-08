import { validateEmail, validatePassword, validateRequired, getErrorMessage } from '../../src/utils/validation';

describe('Validation Utils', () => {
  describe('validateEmail', () => {
    it('should accept valid email addresses', () => {
      expect(validateEmail('user@example.com')).toBe(true);
      expect(validateEmail('test.user@example.com')).toBe(true);
      expect(validateEmail('user+tag@example.co.uk')).toBe(true);
      expect(validateEmail('user_name@example-domain.com')).toBe(true);
    });

    it('should reject invalid email addresses', () => {
      expect(validateEmail('invalid')).toBe(false);
      expect(validateEmail('invalid@')).toBe(false);
      expect(validateEmail('@example.com')).toBe(false);
      expect(validateEmail('user @example.com')).toBe(false);
      expect(validateEmail('user@example')).toBe(false);
      expect(validateEmail('user@.com')).toBe(false);
    });

    it('should handle special characters correctly', () => {
      expect(validateEmail('user+filter@example.com')).toBe(true);
      expect(validateEmail('user.name@example.com')).toBe(true);
      expect(validateEmail('user%test@example.com')).toBe(true);
    });

    it('should require proper TLD', () => {
      expect(validateEmail('user@example.c')).toBe(false); // TLD too short
      expect(validateEmail('user@example.com')).toBe(true);
      expect(validateEmail('user@example.co.uk')).toBe(true);
    });
  });

  describe('validatePassword', () => {
    it('should accept passwords with 8+ characters', () => {
      expect(validatePassword('12345678')).toBe(true);
      expect(validatePassword('password123')).toBe(true);
    });

    it('should reject passwords shorter than 8 characters', () => {
      expect(validatePassword('1234567')).toBe(false);
      expect(validatePassword('pass')).toBe(false);
      expect(validatePassword('')).toBe(false);
    });
  });

  describe('validateRequired', () => {
    it('should accept non-empty strings', () => {
      expect(validateRequired('test')).toBe(true);
      expect(validateRequired('a')).toBe(true);
    });

    it('should reject empty or whitespace-only strings', () => {
      expect(validateRequired('')).toBe(false);
      expect(validateRequired('   ')).toBe(false);
      expect(validateRequired('\t')).toBe(false);
    });
  });

  describe('getErrorMessage', () => {
    it('should return error for required fields', () => {
      expect(getErrorMessage('Name', '')).toBe('Name is required');
      expect(getErrorMessage('Email', '   ')).toBe('Email is required');
    });

    it('should return error for invalid email', () => {
      expect(getErrorMessage('Email', 'invalid')).toBe('Invalid email format');
    });

    it('should return error for short password', () => {
      expect(getErrorMessage('Password', '123')).toBe('Password must be at least 8 characters');
    });

    it('should return undefined for valid input', () => {
      expect(getErrorMessage('Email', 'test@example.com')).toBeUndefined();
      expect(getErrorMessage('Password', '12345678')).toBeUndefined();
      expect(getErrorMessage('Name', 'John Doe')).toBeUndefined();
    });
  });
});
