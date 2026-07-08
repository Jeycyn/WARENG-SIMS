import { prisma } from '../config/database';

export class FooterRepository {
  async getSettings() {
    // Fetches the single configuration row or creates it if it doesn't exist
    const config = await prisma.footerSettings.findFirst();
    if (!config) {
      return prisma.footerSettings.create({
        data: {
          officeAddress: 'Main Campus Intersection, Admin Block',
          primaryPhone: '+123456789',
          contactEmail: 'info@school.edu',
          copyrightText: '© 2026 School Portal. All Rights Reserved.',
        },
      });
    }
    return config;
  }

  async updateSettings(id: bigint, data: any) {
    return prisma.footerSettings.update({
      where: { id },
      data,
    });
  }
}