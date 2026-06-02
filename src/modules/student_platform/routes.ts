import { Router } from 'express';
import * as controller from './controller';
import { inputSanitizer } from '../../core/middleware/inputSanitizer';
import { student_platformSchema } from './schema';
import { authMiddleware } from '../../core/middleware/authMiddleware';

const router = Router();

router.use(authMiddleware);

router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', inputSanitizer(student_platformSchema), controller.create);
router.patch('/:id', inputSanitizer(student_platformSchema), controller.update);
router.delete('/:id', controller.remove);

export default router;
