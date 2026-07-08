import { Router } from 'express';
import { DepartmentController } from '../controllers/department/department.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, createDepartmentSchema } from '../middleware/validation';

const router = Router();
const controller = new DepartmentController();

router.get('/', controller.getAll);

// Protected Admin Endpoints
router.post('/', protect, restrictTo('Super Admin', 'Administrator'), uploadMiddleware.single('image'), validate(createDepartmentSchema), controller.create);
router.put('/:id', protect, restrictTo('Super Admin', 'Administrator'), uploadMiddleware.single('image'), validate(createDepartmentSchema), controller.update);
router.delete('/:id', protect, restrictTo('Super Admin'), controller.delete);

export default router;