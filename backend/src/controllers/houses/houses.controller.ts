import { Request, Response } from 'express';
import { HousesService } from '../../services/houses.service.js';
import { catchAsync } from '../../utils/catchAsync.js';

const housesService = new HousesService();

export class HousesController {
  public getAll = catchAsync(async (req: Request, res: Response) => {
    const data = await housesService.getHouses();
    res.status(200).json({ success: true, message: 'School houses listed successfully', data });
  });

  public create = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await housesService.createHouse(req.body, filename);
    res.status(201).json({ success: true, message: 'School house provisioned successfully', data: result });
  });

  public update = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    const filename = req.file ? req.file.filename : undefined;
    const result = await housesService.updateHouse(id, req.body, filename);
    res.status(200).json({ success: true, message: 'School house updated successfully', data: result });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    await housesService.deleteHouse(id);
    res.status(200).json({ success: true, message: 'School house permanently dropped', data: {} });
  });
}