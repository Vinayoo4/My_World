import { Router } from 'express';
import * as controller from './controller';

const router = Router();

router.get('/stats', controller.stats);
router.get('/forecast', controller.forecast);
router.get('/health', controller.health);

export default router;
