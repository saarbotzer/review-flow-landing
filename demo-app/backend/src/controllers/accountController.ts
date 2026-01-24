import { Request, Response } from 'express';
import { AccountService } from '../services/accountService';

export class AccountController {
  private accountService: AccountService;

  constructor() {
    this.accountService = new AccountService();
  }

  async getAccounts(req: Request, res: Response): Promise<void> {
    try {
      const accounts = await this.accountService.getAllAccounts();
      res.json(accounts);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch accounts' });
    }
  }

  async getAccountById(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const account = await this.accountService.getAccountById(id);

      if (!account) {
        res.status(404).json({ error: 'Account not found' });
        return;
      }

      res.json(account);
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch account' });
    }
  }

  async createAccount(req: Request, res: Response): Promise<void> {
    try {
      const accountData = req.body;
      const newAccount = await this.accountService.createAccount(accountData);
      res.status(201).json(newAccount);
    } catch (error) {
      res.status(500).json({ error: 'Failed to create account' });
    }
  }

  async updateAccount(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      const accountData = req.body;
      const updatedAccount = await this.accountService.updateAccount(id, accountData);

      if (!updatedAccount) {
        res.status(404).json({ error: 'Account not found' });
        return;
      }

      res.json(updatedAccount);
    } catch (error) {
      res.status(500).json({ error: 'Failed to update account' });
    }
  }

  async deleteAccount(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;
      await this.accountService.deleteAccount(id);
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete account' });
    }
  }
}
