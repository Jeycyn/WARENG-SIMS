import { Request, Response } from 'express';
import { AchievementService } from '../../services/achievement.service';
import { catchAsync } from '../../utils/catchAsync';

const achievementService = new AchievementService();

export class AchievementController {
  public getAll = catchAsync(async (req: Request, res: Response) => {
    const data = await achievementService.listAchievements();
    res.status(200).json({ success: true, message: 'School achievements board loaded', data });
  });

  public create = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await achievementService.logAchievement(req.body, filename);
    res.status(201).json({ success: true, message: 'Honor roll achievement posted', data: result });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    await achievementService.removeAchievement(BigInt(req.params.id));
    res.status(200).json({ success: true, message: 'Achievement record removed cleanly' });
  });
}