import { AlumniRepository } from '../repositories/alumni.repository.js';
import { AppError } from '../utils/appError.js';

const alumniRepo = new AlumniRepository();

export class AlumniService {
  async registerAlumni(data: any, avatarFilename?: string) {
    const payload = { ...data };
    if (avatarFilename) {
      payload.avatar = `/uploads/${avatarFilename}`;
    }
    return alumniRepo.create(payload);
  }

  async listAlumni(verifiedOnly = false) {
    return alumniRepo.getAll(verifiedOnly);
  }

  async verifyAlumniStatus(id: bigint, isVerified: boolean) {
    const existing = await alumniRepo.findById(id);
    if (!existing) throw new AppError('Alumni profile record not found', 404);
    return alumniRepo.updateVerification(id, isVerified);
  }

  async removeAlumniProfile(id: bigint) {
    const existing = await alumniRepo.findById(id);
    if (!existing) throw new AppError('Alumni profile record not found', 404);
    return alumniRepo.delete(id);
  }
}