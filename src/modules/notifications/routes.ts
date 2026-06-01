import { Router } from 'express';
import * as controller from './controller';
import { inputSanitizer } from '../../core/middleware/inputSanitizer';
import { notificationsSchema } from './schema';
import { authMiddleware } from '../../core/middleware/authMiddleware';

const router = Router();

router.use(authMiddleware);

router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', inputSanitizer(notificationsSchema), controller.create);
router.patch('/:id', inputSanitizer(notificationsSchema), controller.update);
router.delete('/:id', controller.remove);

export default router;
