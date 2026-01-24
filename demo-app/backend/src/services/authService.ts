import { UserService } from './userService';
import { generateToken, verifyToken as verifyJWT } from '../utils/jwt';

export interface LoginResult {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export class AuthService {
  private userService: UserService;

  constructor() {
    this.userService = new UserService();
  }

  async login(email: string, password: string): Promise<LoginResult | null> {
    // In a real app, you would hash and compare passwords
    const users = await this.userService.getAllUsers();
    const user = users.find(u => u.email === email);

    if (!user) {
      return null;
    }

    // Generate JWT token
    const token = generateToken({ userId: user.id, email: user.email });

    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    };
  }

  async verifyToken(token: string): Promise<boolean> {
    try {
      const payload = verifyJWT(token);
      return !!payload;
    } catch {
      return false;
    }
  }
}
