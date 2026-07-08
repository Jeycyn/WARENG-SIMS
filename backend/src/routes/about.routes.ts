import { Router } from 'express';
import { AboutController } from '../controllers/about/about.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, updateAboutSchoolSchema } from '../middleware/validation';

const router = Router();
const controller = new AboutController();

// Public viewpoint
router.get('/', controller.get);

// Admin layout adjustments
router.put(
  '/admin',
  protect,
  restrictTo('Super Admin', 'Administrator', 'Content Editor'),
  uploadMiddleware.single('principalPhoto'),
  validate(updateAboutSchoolSchema),
  controller.update
);

export default router;