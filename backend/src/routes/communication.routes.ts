import { Router } from 'express';
import { CommunicationController } from '../controllers/communication/communication.controller';
import { protect, restrictTo } from '../middleware/auth';
import { validate, createInquirySchema, updateFooterSchema } from '../middleware/validation';

const router = Router();
const controller = new CommunicationController();

// Public Interactions
router.post('/contact-us', validate(createInquirySchema), controller.postInquiry);
router.get('/footer', controller.fetchFooter);

// Protected Control Dashboards
router.get('/admin/inquiries', protect, restrictTo('Super Admin', 'Administrator', 'Content Editor'), controller.getInquiries);
router.patch('/admin/inquiries/:id/review', protect, restrictTo('Super Admin', 'Administrator'), controller.patchInquiryState);
router.delete('/admin/inquiries/:id', protect, restrictTo('Super Admin'), controller.dropInquiry);

router.put('/admin/footer', protect, restrictTo('Super Admin', 'Administrator'), validate(updateFooterSchema), controller.updateFooter);

export default router;