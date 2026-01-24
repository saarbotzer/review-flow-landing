import { Request, Response } from 'express';
import { AuthService } from '../services/authService';
import { sendSuccess, sendError } from '../utils/response';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  async login(req: Request, res: Response): Promise<void> {
    try {
      const { email, password } = req.body;

      if (!email || !password) {
        sendError(res, 'Email and password are required', 400);
        return;
      }

      const result = await this.authService.login(email, password);

      if (!result) {
        sendError(res, 'Invalid credentials', 401);
        return;
      }

      sendSuccess(res, result);
    } catch (error) {
      sendError(res, 'Login failed', 500);
    }
  }

  async logout(req: Request, res: Response): Promise<void> {
    try {
      // In a real app, you might invalidate the token here
      sendSuccess(res, { message: 'Logged out successfully' });
    } catch (error) {
      sendError(res, 'Logout failed', 500);
    }
  }

  async verifyToken(req: Request, res: Response): Promise<void> {
    try {
      const { token } = req.body;

      if (!token) {
        sendError(res, 'Token is required', 400);
        return;
      }

      const isValid = await this.authService.verifyToken(token);

      if (!isValid) {
        sendError(res, 'Invalid token', 401);
        return;
      }

      sendSuccess(res, { valid: true });
    } catch (error) {
      sendError(res, 'Token verification failed', 500);
    }
  }
}
