import { prisma } from './config/database';

export class AboutRepository {
  async getSettings() {
    return prisma.aboutSchool.findFirst();
  }

  async updateSettings(id: bigint, data: any) {
    return prisma.aboutSchool.update({
      where: { id },
      data,
    });
  }

  async createSettings(data: any) {
    return prisma.aboutSchool.create({ data });
  }
}