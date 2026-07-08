import { prisma } from '../config/database';

export class OutreachRepository {
  async getAll() {
    return prisma.communityOutreach.findMany({
      orderBy: { activityDate: 'desc' },
    });
  }

  async findById(id: bigint) {
    return prisma.communityOutreach.findUnique({ where: { id } });
  }

  async create(data: any) {
    return prisma.communityOutreach.create({ data });
  }

  async update(id: bigint, data: any) {
    return prisma.communityOutreach.update({ where: { id }, data });
  }

  async delete(id: bigint) {
    return prisma.communityOutreach.delete({ where: { id } });
  }
}