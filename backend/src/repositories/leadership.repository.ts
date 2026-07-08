import { prisma } from '../config/database';

export class LeadershipRepository {
  async create(data: any) {
    return prisma.studentLeader.create({ data });
  }

  async getAll() {
    return prisma.studentLeader.findMany({
      orderBy: { academicYear: 'desc' },
    });
  }

  async findById(id: bigint) {
    return prisma.studentLeader.findUnique({ where: { id } });
  }

  async delete(id: bigint) {
    return prisma.studentLeader.delete({ where: { id } });
  }
}