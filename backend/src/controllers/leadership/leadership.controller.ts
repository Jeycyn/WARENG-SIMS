import { Request, Response } from 'express';
import { LeadershipService } from '../../services/leadership.service';
import { catchAsync } from '../../utils/catchAsync';

const leadershipService = new LeadershipService();

export class LeadershipController {
  public getAll = catchAsync(async (req: Request, res: Response) => {
    const data = await leadershipService.listLeaders();
    res.status(200).json({ success: true, message: 'Student council roster pulled', data });
  });

  public create = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await leadershipService.addLeader(req.body, filename);
    res.status(201).json({ success: true, message: 'Student leader mapped successfully', data: result });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    await leadershipService.removeLeader(BigInt(req.params.id));
    res.status(200).json({ success: true, message: 'Leadership structural post removed' });
  });
}