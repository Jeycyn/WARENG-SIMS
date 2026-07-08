import { Request, Response } from 'express';
import { OutreachService } from '../../services/outreach.service';
import { catchAsync } from '../../utils/catchAsync';

const outreachService = new OutreachService();

export class OutreachController {
  public getAll = catchAsync(async (req: Request, res: Response) => {
    const data = await outreachService.listPrograms();
    res.status(200).json({ success: true, message: 'Outreach logs fetched', data });
  });

  public create = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await outreachService.createProgram(req.body, filename);
    res.status(201).json({ success: true, message: 'Outreach timeline entry logged', data: result });
  });

  public update = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    const filename = req.file ? req.file.filename : undefined;
    const result = await outreachService.updateProgram(id, req.body, filename);
    res.status(200).json({ success: true, message: 'Outreach information updated', data: result });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    await outreachService.deleteProgram(id);
    res.status(200).json({ success: true, message: 'Outreach entry permanently dropped' });
  });
}