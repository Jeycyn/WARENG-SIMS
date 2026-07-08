import { prisma } from './config/database';

export class AdminRepository {
  async findByEmail(email: string) {
    return prisma.admin.findUnique({
      where: { email },
    });
  }

  async findById(id: bigint) {
    return prisma.admin.findUnique({
      where: { id },
    });
  }

  async updateLastLogin(id: bigint) {
    return prisma.admin.update({
      where: { id },
      data: { lastLogin: new Date() },
    });
  }
}