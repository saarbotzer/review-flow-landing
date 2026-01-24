import { AuthService } from '../../src/services/authService';

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
  });

  describe('login', () => {
    it('should return token and user for valid credentials', async () => {
      const result = await authService.login('john@example.com', 'password123');

      expect(result).toBeDefined();
      expect(result?.token).toBeDefined();
      expect(result?.user).toHaveProperty('id');
      expect(result?.user).toHaveProperty('email', 'john@example.com');
      expect(result?.user).toHaveProperty('name');
    });

    it('should return null for invalid email', async () => {
      const result = await authService.login('invalid@example.com', 'password123');
      expect(result).toBeNull();
    });
  });

  describe('verifyToken', () => {
    it('should return true for valid token', async () => {
      const loginResult = await authService.login('john@example.com', 'password123');
      expect(loginResult).toBeDefined();

      const isValid = await authService.verifyToken(loginResult!.token);
      expect(isValid).toBe(true);
    });

    it('should return false for invalid token', async () => {
      const isValid = await authService.verifyToken('invalid-token');
      expect(isValid).toBe(false);
    });
  });
});
