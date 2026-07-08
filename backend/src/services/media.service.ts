import { MediaRepository } from '../repositories/media.repository';
import { AppError } from '../utils/appError';

const mediaRepo = new MediaRepository();

export class MediaService {
  // --- News Layer ---
  async postNews(data: any, filename?: string) {
    const payload = { ...data };
    if (filename) payload.featuredImage = `/uploads/${filename}`;
    return mediaRepo.createNews(payload);
  }
  async listNews(featuredOnly = false) {
    return featuredOnly ? mediaRepo.getFeaturedNews() : mediaRepo.getAllNews();
  }
  async removeNews(id: bigint) {
    const existing = await mediaRepo.findNewsById(id);
    if (!existing) throw new AppError('News entry not found', 404);
    return mediaRepo.deleteNews(id);
  }

  // --- Events Layer ---
  async postEvent(data: any, filename?: string) {
    const payload = { ...data };
    if (filename) payload.bannerImage = `/uploads/${filename}`;
    return mediaRepo.createEvent(payload);
  }
  async listEvents() { return mediaRepo.getAllEvents(); }
  async removeEvent(id: bigint) {
    const existing = await mediaRepo.findEventById(id);
    if (!existing) throw new AppError('Event entry not found', 404);
    return mediaRepo.deleteEvent(id);
  }

  // --- Announcements Layer ---
  async postAnnouncement(data: any) { return mediaRepo.createAnnouncement(data); }
  async listAnnouncements() { return mediaRepo.getActiveAnnouncements(); }
  async removeAnnouncement(id: bigint) {
    const existing = await mediaRepo.findAnnouncementById(id);
    if (!existing) throw new AppError('Announcement not found', 404);
    return mediaRepo.deleteAnnouncement(id);
  }
}