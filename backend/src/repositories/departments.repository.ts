import { prisma } from '../config/database';

export class DepartmentRepository {
  async getAll() {
    return prisma.department.findMany({
      orderBy: { displayOrder: 'asc' },
    });
  }

  async findById(id: bigint) {
    return prisma.department.findUnique({ where: { id } });
  }

  async create(data: any) {
    return prisma.department.create({ data });
  }

  async update(id: bigint, data: any) {
    return prisma.department.update({ where: { id }, data });
  }

  async delete(id: bigint) {
    return prisma.department.delete({ where: { id } });
  }
}