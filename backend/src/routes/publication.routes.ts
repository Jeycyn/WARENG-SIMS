import { Router } from 'express';
import { PublicationController } from '../controllers/publications/publication.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, createPublicationSchema } from '../middleware/validation';

const router = Router();
const controller = new PublicationController();

// Public download streams
router.get('/', controller.getAll);

// Protected admin publishing panel
router.post(
  '/',
  protect,
  restrictTo('Super Admin', 'Administrator', 'Content Editor'),
  uploadMiddleware.fields([
    { name: 'document', maxCount: 1 },
    { name: 'thumbnail', maxCount: 1 }
  ]),
  validate(createPublicationSchema),
  controller.create
);

router.delete('/:id', protect, restrictTo('Super Admin', 'Administrator'), controller.delete);

export default router;