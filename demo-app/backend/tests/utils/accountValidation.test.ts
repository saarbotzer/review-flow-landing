import { validateAccount, sanitizeAccountData } from '../../src/utils/accountValidation';

describe('Account Validation', () => {
  describe('validateAccount', () => {
    it('should pass validation for valid account data', () => {
      const result = validateAccount({
        name: 'John Doe',
        email: 'john@example.com',
      });

      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });

    it('should fail when name is missing', () => {
      const result = validateAccount({
        email: 'john@example.com',
      });

      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Account name is required');
    });

    it('should fail when email is missing', () => {
      const result = validateAccount({
        name: 'John Doe',
      });

      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Account email is required');
    });

    it('should fail when email format is invalid', () => {
      const result = validateAccount({
        name: 'John Doe',
        email: 'invalid-email',
      });

      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Invalid email format');
    });

    it('should fail when name is too long', () => {
      const result = validateAccount({
        name: 'a'.repeat(101),
        email: 'john@example.com',
      });

      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Account name must be less than 100 characters');
    });
  });

  describe('sanitizeAccountData', () => {
    it('should trim and lowercase email', () => {
      const result = sanitizeAccountData({
        name: '  John Doe  ',
        email: '  JOHN@EXAMPLE.COM  ',
      });

      expect(result.name).toBe('John Doe');
      expect(result.email).toBe('john@example.com');
    });
  });
});
