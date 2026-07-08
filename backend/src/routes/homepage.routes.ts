import { Router } from 'express';
import { HomepageController } from '../controllers/homepage/homepage.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, updateHomepageSchema } from '../middleware/validation';

const router = Router();
const controller = new HomepageController();

// Public open viewport
router.get('/', controller.get);

// Admin restricted content panel
router.put(
  '/admin',
  protect,
  restrictTo('Super Admin', 'Administrator', 'Content Editor'),
  uploadMiddleware.single('heroImage'),
  validate(updateHomepageSchema),
  controller.update
);

export default router;