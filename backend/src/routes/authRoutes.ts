import { Router } from 'express';
import { register, login, getMe } from '../controllers/authController';
import { authMiddleware, authRateLimiter } from '../middlewares/authMiddleware';

const router = Router();

router.post('/register', authRateLimiter, register);
router.post('/login', authRateLimiter, login);
router.get('/me', authMiddleware as any, getMe as any);

export default router;
