import { GalleryRepository } from '../repositories/gallery.repository';
import { AppError } from '../utils/appError';

const galleryRepo = new GalleryRepository();

export class GalleryService {
  async addMedia(data: any, file?: Express.Multer.File) {
    const payload = { ...data };

    if (payload.mediaType === 'Image') {
      if (!file) throw new AppError('An image asset upload is required for Image media types', 400);
      payload.mediaUrl = `/uploads/${file.filename}`;
    } else if (payload.mediaType === 'Video') {
      if (!payload.videoUrl) throw new AppError('A valid streaming video URL is required for Video media types', 400);
      payload.mediaUrl = payload.videoUrl;
    }

    return galleryRepo.create(payload);
  }

  async listMedia(albumName?: string) {
    return galleryRepo.getAll(albumName);
  }

  async removeMedia(id: bigint) {
    const existing = await galleryRepo.findById(id);
    if (!existing) throw new AppError('Gallery item record not found', 404);
    return galleryRepo.delete(id);
  }
}