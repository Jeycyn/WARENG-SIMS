import { Request, Response } from 'express';
import { HomepageService } from '../../services/homepage.service';
import { catchAsync } from '../../utils/catchAsync';

const homepageService = new HomepageService();

export class HomepageController {
  public get = catchAsync(async (req: Request, res: Response) => {
    const data = await homepageService.getHomepage();
    res.status(200).json({ success: true, message: 'Homepage metrics fetched', data });
  });

  public update = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await homepageService.updateHomepage(req.body, filename);

    res.status(200).json({
      success: true,
      message: 'Homepage elements updated successfully',
      data: result,
    });
  });
}