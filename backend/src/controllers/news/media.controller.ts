import { Request, Response } from 'express';
import { MediaService } from '../../services/media.service';
import { catchAsync } from '../../utils/catchAsync';

const mediaService = new MediaService();

export class NewsController {
  public getAll = catchAsync(async (req: Request, res: Response) => {
    const featured = req.query.featured === 'true';
    const data = await mediaService.listNews(featured);
    res.status(200).json({ success: true, message: 'News feed pulled successfully', data });
  });

  public create = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await mediaService.postNews(req.body, filename);
    res.status(201).json({ success: true, message: 'News article published', data: result });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    await mediaService.removeNews(BigInt(req.params.id));
    res.status(200).json({ success: true, message: 'News article permanently removed' });
  });
}