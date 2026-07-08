import { DepartmentRepository } from '../repositories/department.repository';
import { AppError } from '../utils/appError';

const deptRepo = new DepartmentRepository();

export class DepartmentService {
  async getDepartments() {
    return deptRepo.getAll();
  }

  async createDepartment(data: any, filename?: string) {
    const payload = { ...data };
    if (filename) payload.image = `/uploads/${filename}`;
    return deptRepo.create(payload);
  }

  async updateDepartment(id: bigint, data: any, filename?: string) {
    const existing = await deptRepo.findById(id);
    if (!existing) throw new AppError('Department not found', 404);

    const payload = { ...data };
    if (filename) payload.image = `/uploads/${filename}`;

    return deptRepo.update(id, payload);
  }

  async deleteDepartment(id: bigint) {
    const existing = await deptRepo.findById(id);
    if (!existing) throw new AppError('Department not found', 404);
    return deptRepo.delete(id);
  }
}