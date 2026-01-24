import { apiService } from './apiService';

export interface User {
  id: string;
  name: string;
  email: string;
}

export class UserService {
  async getUsers(): Promise<User[]> {
    return apiService.get<User[]>('/api/users');
  }

  async getUserById(id: string): Promise<User> {
    return apiService.get<User>(`/api/users/${id}`);
  }

  async createUser(userData: Omit<User, 'id'>): Promise<User> {
    return apiService.post<User>('/api/users', userData);
  }

  async updateUser(id: string, userData: Partial<User>): Promise<User> {
    return apiService.put<User>(`/api/users/${id}`, userData);
  }

  async deleteUser(id: string): Promise<void> {
    return apiService.delete<void>(`/api/users/${id}`);
  }
}

export const userService = new UserService();
