import { HousesRepository } from '../repositories/houses.repository';
import { AppError } from '../utils/appError';

const houseRepo = new HousesRepository();

export class HousesService {
  async getHouses() {
    return houseRepo.getAll();
  }

  async createHouse(data: any, filename?: string) {
    const payload = { ...data };
    if (filename) payload.houseLogo = `/uploads/${filename}`;
    return houseRepo.create(payload);
  }

  async updateHouse(id: bigint, data: any, filename?: string) {
    const existing = await houseRepo.findById(id);
    if (!existing) throw new AppError('School House not found', 404);

    const payload = { ...data };
    if (filename) payload.houseLogo = `/uploads/${filename}`;

    return houseRepo.update(id, payload);
  }

  async deleteHouse(id: bigint) {
    const existing = await houseRepo.findById(id);
    if (!existing) throw new AppError('School House not found', 404);
    return houseRepo.delete(id);
  }
}