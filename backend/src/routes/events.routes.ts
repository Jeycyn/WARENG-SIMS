import { Router } from 'express';
import { EventsController } from '../controllers/events/events.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, createEventSchema } from '../middleware/validation';

const router = Router();
const controller = new EventsController();

router.get('/', controller.getAll);
router.post('/', protect, restrictTo('Super Admin', 'Administrator', 'Content Editor'), uploadMiddleware.single('bannerImage'), validate(createEventSchema), controller.create);
router.delete('/:id', protect, restrictTo('Super Admin', 'Administrator'), controller.delete);

export default router;