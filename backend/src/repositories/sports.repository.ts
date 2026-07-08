import { prisma } from '../config/database';

export class SportsRepository {
  async getAll() {
    return prisma.sport.findMany({ orderBy: { sportName: 'asc' } });
  }

  async findById(id: bigint) {
    return prisma.sport.findUnique({ where: { id } });
  }

  async create(data: any) {
    return prisma.sport.create({ data });
  }

  async update(id: bigint, data: any) {
    return prisma.sport.update({ where: { id }, data });
  }

  async delete(id: bigint) {
    return prisma.sport.delete({ where: { id } });
  }
}