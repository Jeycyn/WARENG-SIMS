import { Router } from 'express';
import { AdminController } from '../controllers/admin/admin.controller';
import { protect, restrictTo } from '../middleware/auth';
import { validate, loginSchema } from '../middleware/validation';

const router = Router();
const adminController = new AdminController();

// Version 1 Public Endpoint
router.post('/login', validate(loginSchema), adminController.login);

// Version 1 Protected & Restricted Admin Endpoints
router.get('/profile', protect, adminController.getProfile);

// Quick example of RBAC restriction for sensitive tasks
router.get(
  '/dashboard',
  protect,
  restrictTo('Super Admin', 'Administrator'),
  (req, res) => {
    res.status(200).json({
      success: true,
      message: 'Welcome to the analytics control cockpit',
      data: {},
    });
  }
);

export default router;