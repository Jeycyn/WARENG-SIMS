import { Router } from 'express';
import { OutreachController } from '../controllers/outreach/outreach.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, createOutreachSchema } from '../middleware/validation';

const router = Router();
const controller = new OutreachController();

router.get('/', controller.getAll);

// Protected Admin Layout Actions
router.post('/', protect, restrictTo('Super Admin', 'Administrator', 'Content Editor'), uploadMiddleware.single('coverImage'), validate(createOutreachSchema), controller.create);
router.put('/:id', protect, restrictTo('Super Admin', 'Administrator', 'Content Editor'), uploadMiddleware.single('coverImage'), validate(createOutreachSchema), controller.update);
router.delete('/:id', protect, restrictTo('Super Admin', 'Administrator'), controller.delete);

export default router;