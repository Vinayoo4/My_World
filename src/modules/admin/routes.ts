import { Router } from 'express';
import * as controller from './controller';
import { authMiddleware } from '../../core/middleware/authMiddleware';
import { roleGuard } from '../../core/middleware/roleGuard';

const router = Router();

router.post('/backup', authMiddleware, roleGuard(['superadmin', 'admin']), controller.backup);

export default router;
