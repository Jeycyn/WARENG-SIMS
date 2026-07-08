import { Router } from 'express';
import { HousesController } from '../controllers/houses/houses.controller';
import { protect, restrictTo } from '../middleware/auth.js';
import { uploadMiddleware } from '../middleware/upload.js';
import { validate, createHouseSchema } from '../middleware/validation.js';

const router = Router();
const controller = new HousesController();

router.get('/', controller.getAll);

// Protected Admin Endpoints
router.post('/', protect, restrictTo('Super Admin', 'Administrator'), uploadMiddleware.single('houseLogo'), validate(createHouseSchema), controller.create);
router.put('/:id', protect, restrictTo('Super Admin', 'Administrator'), uploadMiddleware.single('houseLogo'), validate(createHouseSchema), controller.update);
router.delete('/:id', protect, restrictTo('Super Admin'), controller.delete);

export default router;