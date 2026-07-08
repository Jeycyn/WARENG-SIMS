import { Request, Response } from 'express';
import { ClubsService } from '../../services/clubs.service';
import { catchAsync } from '../../utils/catchAsync';

const clubsService = new ClubsService();

export class ClubsController {
  public getAll = catchAsync(async (req: Request, res: Response) => {
    const data = await clubsService.getClubs();
    res.status(200).json({ success: true, message: 'School clubs catalog pulled', data });
  });

  public create = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await clubsService.createClub(req.body, filename);
    res.status(201).json({ success: true, message: 'Club created successfully', data: result });
  });

  public update = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    const filename = req.file ? req.file.filename : undefined;
    const result = await clubsService.updateClub(id, req.body, filename);
    res.status(200).json({ success: true, message: 'Club updated successfully', data: result });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    await clubsService.deleteClub(id);
    res.status(200).json({ success: true, message: 'Club permanently removed', data: {} });
  });
}