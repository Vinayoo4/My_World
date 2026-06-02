import { Router } from 'express';
import * as controller from './controller';
import { inputSanitizer } from '../../core/middleware/inputSanitizer';
import { meal_planningSchema } from './schema';
import { authMiddleware } from '../../core/middleware/authMiddleware';

const router = Router();

router.use(authMiddleware);

router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', inputSanitizer(meal_planningSchema), controller.create);
router.patch('/:id', inputSanitizer(meal_planningSchema), controller.update);
router.delete('/:id', controller.remove);

export default router;
