import { Router } from 'express';
import * as userController from './controller';
import { inputSanitizer } from '../../core/middleware/inputSanitizer';
import { userCreateSchema, userUpdateSchema } from './schema';
import { authMiddleware } from '../../core/middleware/authMiddleware';
import { roleGuard } from '../../core/middleware/roleGuard';
import { auditLogger } from '../../core/middleware/auditLogger';

const router = Router();

router.use(authMiddleware);

router.get('/', roleGuard(['superadmin', 'admin']), userController.getAll);
router.get('/:id', userController.getOne);

router.post('/', roleGuard(['superadmin', 'admin']), inputSanitizer(userCreateSchema), auditLogger('create', 'user'), userController.create);
router.patch('/:id', roleGuard(['superadmin', 'admin']), inputSanitizer(userUpdateSchema), auditLogger('update', 'user'), userController.update);
router.delete('/:id', roleGuard(['superadmin', 'admin']), auditLogger('delete', 'user'), userController.remove);

export default router;
