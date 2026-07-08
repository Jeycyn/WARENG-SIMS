import { PublicationRepository } from '../repositories/publication.repository';
import { AppError } from '../utils/appError';

const publicationRepo = new PublicationRepository();

export class PublicationService {
  async uploadPublication(data: any, files: { [fieldname: string]: Express.Multer.File[] }) {
    const payload = { ...data };

    // Capture the primary PDF document file
    if (files['document'] && files['document'][0]) {
      payload.fileUrl = `/uploads/${files['document'][0].filename}`;
    } else {
      throw new AppError('The publication PDF document asset is required', 400);
    }

    // Capture an optional thumbnail cover graphic image
    if (files['thumbnail'] && files['thumbnail'][0]) {
      payload.thumbnailUrl = `/uploads/${files['thumbnail'][0].filename}`;
    }

    return publicationRepo.create(payload);
  }

  async listPublications(type?: 'Newsletter' | 'Magazine') {
    return publicationRepo.getAll(type);
  }

  async removePublication(id: bigint) {
    const existing = await publicationRepo.findById(id);
    if (!existing) throw new AppError('Publication entry not found', 404);
    return publicationRepo.delete(id);
  }
}