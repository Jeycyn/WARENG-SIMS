import { prisma } from '../config/database';

export class AlumniRepository {
  async create(data: any) {
    return prisma.alumni.create({ data });
  }

  async getAll(verifiedOnly = false) {
    return prisma.alumni.findMany({
      where: verifiedOnly ? { isVerified: true } : {},
      orderBy: { graduationYear: 'desc' },
    });
  }

  async findById(id: bigint) {
    return prisma.alumni.findUnique({ where: { id } });
  }

  async updateVerification(id: bigint, isVerified: boolean) {
    return prisma.alumni.update({
      where: { id },
      data: { isVerified },
    });
  }

  async delete(id: bigint) {
    return prisma.alumni.delete({ where: { id } });
  }
}