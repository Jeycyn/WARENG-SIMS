import { Request, Response } from 'express';
import { AlumniService } from '../../services/alumni.service';
import { catchAsync } from '../../utils/catchAsync';

const alumniService = new AlumniService();

export class AlumniController {
  public register = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await alumniService.registerAlumni(req.body, filename);

    res.status(201).json({
      success: true,
      message: 'Alumni registration request logged successfully',
      data: result,
    });
  });

  public getPublicDirectory = catchAsync(async (req: Request, res: Response) => {
    const data = await alumniService.listAlumni(true); // Public views only verified members
    res.status(200).json({ success: true, message: 'Alumni directory pulled', data });
  });

  public getAdminListing = catchAsync(async (req: Request, res: Response) => {
    const data = await alumniService.listAlumni(false); // Admin reviews all requests
    res.status(200).json({ success: true, message: 'Master alumni directory pulled', data });
  });

  public verify = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    const { isVerified } = req.body;
    const result = await alumniService.verifyAlumniStatus(id, isVerified);

    res.status(200).json({
      success: true,
      message: 'Alumni verification status updated',
      data: result,
    });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    await alumniService.removeAlumniProfile(id);
    res.status(200).json({ success: true, message: 'Alumni profile deleted permanently' });
  });
}