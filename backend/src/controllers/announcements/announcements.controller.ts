import { Request, Response } from 'express';
import { MediaService } from '../../services/media.service';
import { catchAsync } from '../../utils/catchAsync';

const mediaService = new MediaService();

export class AnnouncementsController {
  public getAll = catchAsync(async (req: Request, res: Response) => {
    const data = await mediaService.listAnnouncements();
    res.status(200).json({ success: true, message: 'Active board announcements fetched', data });
  });

  public create = catchAsync(async (req: Request, res: Response) => {
    const result = await mediaService.postAnnouncement(req.body);
    res.status(201).json({ success: true, message: 'Bulletin announcement broadcasted', data: result });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    await mediaService.removeAnnouncement(BigInt(req.params.id));
    res.status(200).json({ success: true, message: 'Announcement pinned notice retracted' });
  });
}