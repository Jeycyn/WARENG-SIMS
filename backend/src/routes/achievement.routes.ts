import { Router } from 'express';
import { AchievementController } from '../controllers/achievements/achievement.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, createAchievementSchema } from '../middleware/validation';

const router = Router();
const controller = new AchievementController();

router.get('/', controller.getAll);
router.post('/', protect, restrictTo('Super Admin', 'Administrator', 'Content Editor'), uploadMiddleware.single('image'), validate(createAchievementSchema), controller.create);
router.delete('/:id', protect, restrictTo('Super Admin', 'Administrator'), controller.delete);

export default router;