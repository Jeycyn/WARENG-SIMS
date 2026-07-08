import { SportsRepository } from '../repositories/sports.repository';
import { AppError } from '../utils/appError';

const sportsRepo = new SportsRepository();

export class SportsService {
  async getSports() {
    return sportsRepo.getAll();
  }

  async createSport(data: any, filename?: string) {
    const payload = { ...data };
    if (filename) payload.image = `/uploads/${filename}`;
    return sportsRepo.create(payload);
  }

  async updateSport(id: bigint, data: any, filename?: string) {
    const existing = await sportsRepo.findById(id);
    if (!existing) throw new AppError('Sport entry not found', 404);

    const payload = { ...data };
    if (filename) payload.image = `/uploads/${filename}`;

    return sportsRepo.update(id, payload);
  }

  async deleteSport(id: bigint) {
    const existing = await sportsRepo.findById(id);
    if (!existing) throw new AppError('Sport entry not found', 404);
    return sportsRepo.delete(id);
  }
}