import { prisma } from '../config/database';

export class AchievementRepository {
  async create(data: any) {
    return prisma.achievement.create({ data });
  }

  async getAll() {
    return prisma.achievement.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: bigint) {
    return prisma.achievement.findUnique({ where: { id } });
  }

  async delete(id: bigint) {
    return prisma.achievement.delete({ where: { id } });
  }
}