import { Request, Response } from 'express';
import { AdmissionsService } from '../../services/admissions.service';
import { catchAsync } from '../../utils/catchAsync';

const admissionsService = new AdmissionsService();

export class AdmissionsController {
  public submit = catchAsync(async (req: Request, res: Response) => {
    // Collect uploaded multiple document references if sent via Multer arrays
    const uploadedFiles = req.files as Express.Multer.File[] | undefined;
    const result = await admissionsService.submitApplication(req.body, uploadedFiles);

    res.status(201).json({
      success: true,
      message: 'Admission entry recorded successfully.',
      data: { applicationNumber: result.applicationNumber },
    });
  });

  public trackStatus = catchAsync(async (req: Request, res: Response) => {
    const { appNum } = req.params;
    const result = await admissionsService.getStatus(appNum);

    res.status(200).json({
      success: true,
      message: 'Application tracking file synced',
      data: result,
    });
  });

  public listAll = catchAsync(async (req: Request, res: Response) => {
    const data = await admissionsService.listAll();
    res.status(200).json({ success: true, message: 'All admission files pulled', data });
  });

  public updateStatus = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    const { status, remarks } = req.body;
    const result = await admissionsService.updateApplicationStatus(id, status, remarks);

    res.status(200).json({
      success: true,
      message: 'Admission ledger status adjusted successfully',
      data: result,
    });
  });
}