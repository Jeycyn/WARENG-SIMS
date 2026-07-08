import { Request, Response } from 'express';
import { AboutService } from '../../services/about.service';
import { catchAsync } from '../../utils/catchAsync';

const aboutService = new AboutService();

export class AboutController {
  public get = catchAsync(async (req: Request, res: Response) => {
    const data = await aboutService.getAbout();
    res.status(200).json({ success: true, message: 'About layout content fetched', data });
  });

  public update = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await aboutService.updateAbout(req.body, filename);

    res.status(200).json({
      success: true,
      message: 'About configurations updated successfully',
      data: result,
    });
  });
}