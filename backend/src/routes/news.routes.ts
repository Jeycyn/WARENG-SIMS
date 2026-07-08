import { Router } from 'express';
import { NewsController } from '../controllers/news/news.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, createNewsSchema } from '../middleware/validation';

const router = Router();
const controller = new NewsController();

router.get('/', controller.getAll);
router.post('/', protect, restrictTo('Super Admin', 'Administrator', 'Content Editor'), uploadMiddleware.single('featuredImage'), validate(createNewsSchema), controller.create);
router.delete('/:id', protect, restrictTo('Super Admin', 'Administrator'), controller.delete);

export default router;