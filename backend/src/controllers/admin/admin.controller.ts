import { Request, Response } from 'express';
import { AdminService } from '../../services/admin.service';
import { catchAsync } from '../../utils/catchAsync.js';

const adminService = new AdminService();

export class AdminController {
  public login = catchAsync(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const result = await adminService.loginAdmin(email, password);

    res.status(200).json({
      success: true,
      message: 'Admin authentication completed successfully',
      data: result,
    });
  });

  public getProfile = catchAsync(async (req: Request, res: Response) => {
    // req.user is safely attached by our 'protect' middleware layer
    res.status(200).json({
      success: true,
      message: 'Admin profile fetched successfully',
      data: { user: req.user },
    });
  });
}