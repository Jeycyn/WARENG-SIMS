import { Router } from 'express';
import { AlumniController } from '../controllers/alumni/alumni.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, registerAlumniSchema, verifyAlumniSchema } from '../middleware/validation';

const router = Router();
const controller = new AlumniController();

// Public Routes
router.post('/register', uploadMiddleware.single('avatar'), validate(registerAlumniSchema), controller.register);
router.get('/directory', controller.getPublicDirectory);

// Protected Admin Management Routes
router.get('/admin/all', protect, restrictTo('Super Admin', 'Administrator'), controller.getAdminListing);
router.patch('/admin/:id/verify', protect, restrictTo('Super Admin', 'Administrator'), validate(verifyAlumniSchema), controller.verify);
router.delete('/admin/:id', protect, restrictTo('Super Admin'), controller.delete);

export default router;