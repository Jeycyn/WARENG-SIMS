import { prisma } from '../config/database';

export class ClubsRepository {
  async getAll() {
    return prisma.club.findMany({ orderBy: { clubName: 'asc' } });
  }

  async findById(id: bigint) {
    return prisma.club.findUnique({ where: { id } });
  }

  async create(data: any) {
    return prisma.club.create({ data });
  }

  async update(id: bigint, data: any) {
    return prisma.club.update({ where: { id }, data });
  }

  async delete(id: bigint) {
    return prisma.club.delete({ where: { id } });
  }
}