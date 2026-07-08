import { Router } from 'express';
import { AdmissionsController } from '../controllers/admissions/admissions.controller';
import { protect, restrictTo } from '../middleware/auth';
import { uploadMiddleware } from '../middleware/upload';
import { validate, createAdmissionApplicationSchema, updateAdmissionStatusSchema } from '../middleware/validation';

const router = Router();
const controller = new AdmissionsController();

// Public Portals
router.post('/apply', uploadMiddleware.array('documents', 5), validate(createAdmissionApplicationSchema), controller.submit);
router.get('/status/:appNum', controller.trackStatus);

// Restricted Administration Panel Pipeline
router.get('/admin/all', protect, restrictTo('Super Admin', 'Administrator'), controller.listAll);
router.patch('/admin/:id/status', protect, restrictTo('Super Admin', 'Administrator'), validate(updateAdmissionStatusSchema), controller.updateStatus);

export default router;