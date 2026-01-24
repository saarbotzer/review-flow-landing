export interface Account {
  id: string;
  name: string;
  email: string;
}

export class AccountService {
  private accounts: Account[] = [
    { id: '1', name: 'John Doe', email: 'john@example.com' },
    { id: '2', name: 'Jane Smith', email: 'jane@example.com' },
  ];

  async getAllAccounts(): Promise<Account[]> {
    return this.accounts;
  }

  async getAccountById(id: string): Promise<Account | undefined> {
    return this.accounts.find(account => account.id === id);
  }

  async createAccount(accountData: Omit<Account, 'id'>): Promise<Account> {
    const newAccount: Account = {
      id: String(this.accounts.length + 1),
      ...accountData,
    };
    this.accounts.push(newAccount);
    return newAccount;
  }

  async updateAccount(id: string, accountData: Partial<Account>): Promise<Account | undefined> {
    const index = this.accounts.findIndex(account => account.id === id);
    if (index === -1) {
      return undefined;
    }

    this.accounts[index] = {
      ...this.accounts[index],
      ...accountData,
    };

    return this.accounts[index];
  }

  async deleteAccount(id: string): Promise<boolean> {
    const index = this.accounts.findIndex(account => account.id === id);
    if (index === -1) {
      return false;
    }

    this.accounts.splice(index, 1);
    return true;
  }
}
