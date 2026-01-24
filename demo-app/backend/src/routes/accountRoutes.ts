import { Router } from 'express';
import { AccountController } from '../controllers/accountController';
import { authMiddleware } from '../middleware/auth';

const router = Router();
const accountController = new AccountController();

// Public routes
router.get('/accounts', accountController.getAccounts.bind(accountController));
router.get('/accounts/:id', accountController.getAccountById.bind(accountController));

// Protected routes (require authentication)
router.post('/accounts', authMiddleware, accountController.createAccount.bind(accountController));
router.put('/accounts/:id', authMiddleware, accountController.updateAccount.bind(accountController));
router.delete('/accounts/:id', authMiddleware, accountController.deleteAccount.bind(accountController));

export default router;
