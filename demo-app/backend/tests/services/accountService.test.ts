import { AccountService } from '../../src/services/accountService';

describe('AccountService', () => {
  let accountService: AccountService;

  beforeEach(() => {
    accountService = new AccountService();
  });

  describe('getAllAccounts', () => {
    it('should return all accounts', async () => {
      const accounts = await accountService.getAllAccounts();
      expect(accounts).toHaveLength(2);
      expect(accounts[0]).toHaveProperty('id');
      expect(accounts[0]).toHaveProperty('name');
      expect(accounts[0]).toHaveProperty('email');
    });
  });

  describe('getAccountById', () => {
    it('should return account when found', async () => {
      const account = await accountService.getAccountById('1');
      expect(account).toBeDefined();
      expect(account?.id).toBe('1');
    });

    it('should return undefined when account not found', async () => {
      const account = await accountService.getAccountById('999');
      expect(account).toBeUndefined();
    });
  });

  describe('createAccount', () => {
    it('should create a new account', async () => {
      const newAccount = await accountService.createAccount({
        name: 'Test Account',
        email: 'test@example.com',
      });

      expect(newAccount).toHaveProperty('id');
      expect(newAccount.name).toBe('Test Account');
      expect(newAccount.email).toBe('test@example.com');
    });
  });
});
