import { Router } from 'express';
import * as authController from './controller';
import { inputSanitizer } from '../../core/middleware/inputSanitizer';
import { authRegisterSchema, authLoginSchema, authRefreshSchema } from './schema';
import { rateLimiter } from '../../core/middleware/rateLimiter';
import { authMiddleware } from '../../core/middleware/authMiddleware';

const router = Router();

router.post('/register', inputSanitizer(authRegisterSchema), authController.register);
router.post('/login', rateLimiter(5, 15 * 60 * 1000), inputSanitizer(authLoginSchema), authController.login);
router.post('/refresh', inputSanitizer(authRefreshSchema), authController.refresh);
router.post('/logout', authMiddleware, authController.logout);

export default router;
