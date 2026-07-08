import { Request, Response } from 'express';
import { SportsService } from '../../services/sports.service';
import { catchAsync } from '../../utils/catchAsync';

const sportsService = new SportsService();

export class SportsController {
  public getAll = catchAsync(async (req: Request, res: Response) => {
    const data = await sportsService.getSports();
    res.status(200).json({ success: true, message: 'School sports program catalog pulled', data });
  });

  public create = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await sportsService.createSport(req.body, filename);
    res.status(201).json({ success: true, message: 'Sport discipline added', data: result });
  });

  public update = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    const filename = req.file ? req.file.filename : undefined;
    const result = await sportsService.updateSport(id, req.body, filename);
    res.status(200).json({ success: true, message: 'Sport discipline profile updated', data: result });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    await sportsService.deleteSport(id);
    res.status(200).json({ success: true, message: 'Sport discipline permanently dropped', data: {} });
  });
}