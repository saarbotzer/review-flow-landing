import { apiService } from './apiService';

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export class AuthService {
  async login(email: string, password: string): Promise<LoginResponse> {
    return apiService.post<LoginResponse>('/api/auth/login', { email, password });
  }

  async logout(): Promise<void> {
    return apiService.post<void>('/api/auth/logout', {});
  }

  async verifyToken(token: string): Promise<boolean> {
    try {
      await apiService.post<void>('/api/auth/verify', { token });
      return true;
    } catch {
      return false;
    }
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  removeToken(): void {
    localStorage.removeItem('token');
  }
}

export const authService = new AuthService();
