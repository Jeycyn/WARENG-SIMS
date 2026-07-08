import { prisma } from '../config/database';

export class HousesRepository {
  async getAll() {
    return prisma.schoolHouse.findMany({
      orderBy: { houseName: 'asc' },
    });
  }

  async findById(id: bigint) {
    return prisma.schoolHouse.findUnique({ where: { id } });
  }

  async create(data: any) {
    return prisma.schoolHouse.create({ data });
  }

  async update(id: bigint, data: any) {
    return prisma.schoolHouse.update({ where: { id }, data });
  }

  async delete(id: bigint) {
    return prisma.schoolHouse.delete({ where: { id } });
  }
}