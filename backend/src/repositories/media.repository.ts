import { prisma } from '../config/database';

export class MediaRepository {
  // --- News Handlers ---
  async createNews(data: any) { return prisma.news.create({ data }); }
  async getAllNews() { return prisma.news.findMany({ orderBy: { createdAt: 'desc' } }); }
  async getFeaturedNews() { return prisma.news.findMany({ where: { isFeatured: true }, orderBy: { createdAt: 'desc' } }); }
  async findNewsById(id: bigint) { return prisma.news.findUnique({ where: { id } }); }
  async updateNews(id: bigint, data: any) { return prisma.news.update({ where: { id }, data }); }
  async deleteNews(id: bigint) { return prisma.news.delete({ where: { id } }); }

  // --- Events Handlers ---
  async createEvent(data: any) { return prisma.event.create({ data }); }
  async getAllEvents() { return prisma.event.findMany({ orderBy: { eventDate: 'asc' } }); }
  async findEventById(id: bigint) { return prisma.event.findUnique({ where: { id } }); }
  async updateEvent(id: bigint, data: any) { return prisma.event.update({ where: { id }, data }); }
  async deleteEvent(id: bigint) { return prisma.event.delete({ where: { id } }); }

  // --- Announcements Handlers ---
  async createAnnouncement(data: any) { return prisma.announcement.create({ data }); }
  async getActiveAnnouncements() {
    return prisma.announcement.findMany({
      where: {
        OR: [
          { expiresAt: null },
          { expiresAt: { gte: new Date() } }
        ]
      },
      orderBy: { createdAt: 'desc' }
    });
  }
  async findAnnouncementById(id: bigint) { return prisma.announcement.findUnique({ where: { id } }); }
  async deleteAnnouncement(id: bigint) { return prisma.announcement.delete({ where: { id } }); }
}