import { apiService } from './apiService';

export interface Account {
  id: string;
  name: string;
  email: string;
}

export class AccountService {
  async getAccounts(): Promise<Account[]> {
    return apiService.get<Account[]>('/api/accounts');
  }

  async getAccountById(id: string): Promise<Account> {
    return apiService.get<Account>(`/api/accounts/${id}`);
  }

  async createAccount(accountData: Omit<Account, 'id'>): Promise<Account> {
    return apiService.post<Account>('/api/accounts', accountData);
  }

  async updateAccount(id: string, accountData: Partial<Account>): Promise<Account> {
    return apiService.put<Account>(`/api/accounts/${id}`, accountData);
  }

  async deleteAccount(id: string): Promise<void> {
    return apiService.delete<void>(`/api/accounts/${id}`);
  }
}

export const accountService = new AccountService();
