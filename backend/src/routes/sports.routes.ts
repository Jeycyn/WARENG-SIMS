import { Router } from 'express';
import { SportsController } from '../controllers/sports/sports.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, createSportSchema } from '../middleware/validation';

const router = Router();
const controller = new SportsController();

router.get('/', controller.getAll);

// Protected Admin Endpoints
router.post('/', protect, restrictTo('Super Admin', 'Administrator', 'Content Editor'), uploadMiddleware.single('image'), validate(createSportSchema), controller.create);
router.put('/:id', protect, restrictTo('Super Admin', 'Administrator', 'Content Editor'), uploadMiddleware.single('image'), validate(createSportSchema), controller.update);
router.delete('/:id', protect, restrictTo('Super Admin', 'Administrator'), controller.delete);

export default router;