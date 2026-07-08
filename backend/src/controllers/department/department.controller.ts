import { Request, Response } from 'express';
import { DepartmentService } from '../../services/department.service';
import { catchAsync } from '../../utils/catchAsync';

const deptService = new DepartmentService();

export class DepartmentController {
  public getAll = catchAsync(async (req: Request, res: Response) => {
    const data = await deptService.getDepartments();
    res.status(200).json({ success: true, message: 'Departments structural mapping listed', data });
  });

  public create = catchAsync(async (req: Request, res: Response) => {
    const filename = req.file ? req.file.filename : undefined;
    const result = await deptService.createDepartment(req.body, filename);
    res.status(201).json({ success: true, message: 'Department created successfully', data: result });
  });

  public update = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    const filename = req.file ? req.file.filename : undefined;
    const result = await deptService.updateDepartment(id, req.body, filename);
    res.status(200).json({ success: true, message: 'Department updated successfully', data: result });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    await deptService.deleteDepartment(id);
    res.status(200).json({ success: true, message: 'Department permanently dropped', data: {} });
  });
}