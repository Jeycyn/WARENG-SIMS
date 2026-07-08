import { Router } from 'express';
import { GalleryController } from '../controllers/gallery/gallery.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, createGallerySchema } from '../middleware/validation';

const router = Router();
const controller = new GalleryController();

// Public stream viewport
router.get('/', controller.getAll);

// Protected admin content management endpoints
router.post(
  '/',
  protect,
  restrictTo('Super Admin', 'Administrator', 'Content Editor'),
  uploadMiddleware.single('imageFile'),
  validate(createGallerySchema),
  controller.create
);

router.delete('/:id', protect, restrictTo('Super Admin', 'Administrator'), controller.delete);

export default router;