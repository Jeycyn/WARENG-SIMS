import { ClubsRepository } from '../repositories/clubs.repository';
import { AppError } from '../utils/appError';

const clubsRepo = new ClubsRepository();

export class ClubsService {
  async getClubs() {
    return clubsRepo.getAll();
  }

  async createClub(data: any, filename?: string) {
    const payload = { ...data };
    if (filename) payload.image = `/uploads/${filename}`;
    return clubsRepo.create(payload);
  }

  async updateClub(id: bigint, data: any, filename?: string) {
    const existing = await clubsRepo.findById(id);
    if (!existing) throw new AppError('Club not found', 404);

    const payload = { ...data };
    if (filename) payload.image = `/uploads/${filename}`;

    return clubsRepo.update(id, payload);
  }

  async deleteClub(id: bigint) {
    const existing = await clubsRepo.findById(id);
    if (!existing) throw new AppError('Club not found', 404);
    return clubsRepo.delete(id);
  }
}