import { Router } from 'express';
import { LeadershipController } from '../controllers/leadership/leadership.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, createLeaderSchema } from '../middleware/validation';

const router = Router();
const controller = new LeadershipController();

router.get('/', controller.getAll);
router.post('/', protect, restrictTo('Super Admin', 'Administrator', 'Content Editor'), uploadMiddleware.single('photo'), validate(createLeaderSchema), controller.create);
router.delete('/:id', protect, restrictTo('Super Admin', 'Administrator'), controller.delete);

export default router;