import { Request, Response } from 'express';
import { MediaService } from '../../services/media.service';
import { catchAsync } from '../../utils/catchAsync';

const mediaService = new MediaService();

export class EventsController {
  public getAll = catchAsync(async (req: Request, res: Response) => {
    const data = await mediaService.listEvents();
    res.status(200).json({ success: true, message: 'School calendar events pulled', data });
  });

  public create = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await mediaService.postEvent(req.body, filename);
    res.status(201).json({ success: true, message: 'Calendar event published', data: result });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    await mediaService.removeEvent(BigInt(req.params.id));
    res.status(200).json({ success: true, message: 'Event entry removed from calendar' });
  });
}