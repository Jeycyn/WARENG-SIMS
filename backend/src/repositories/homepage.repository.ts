import { prisma } from './config/database';

export class HomepageRepository {
  async getSettings() {
    // Return the first row or null (since it acts as a single-row configurations setup)
    return prisma.homepage.findFirst();
  }

  async updateSettings(id: bigint, data: any) {
    return prisma.homepage.update({
      where: { id },
      data,
    });
  }

  async createSettings(data: any) {
    return prisma.homepage.create({ data });
  }
}