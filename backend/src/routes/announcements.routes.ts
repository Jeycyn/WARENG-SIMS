import { Router } from 'express';
import { AnnouncementsController } from '../controllers/announcements/announcements.controller';
import { protect, restrictTo } from '../middleware/auth';
import { validate, createAnnouncementSchema } from '../middleware/validation';

const router = Router();
const controller = new AnnouncementsController();

router.get('/', controller.getAll);
router.post('/', protect, restrictTo('Super Admin', 'Administrator', 'Content Editor'), validate(createAnnouncementSchema), controller.create);
router.delete('/:id', protect, restrictTo('Super Admin', 'Administrator'), controller.delete);

export default router;