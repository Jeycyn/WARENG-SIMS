import { LeadershipRepository } from '../repositories/leadership.repository';
import { AppError } from '../utils/appError';

const leaderRepo = new LeadershipRepository();

export class LeadershipService {
  async addLeader(data: any, photoFilename?: string) {
    const payload = { ...data };
    if (photoFilename) payload.photo = `/uploads/${photoFilename}`;
    return leaderRepo.create(payload);
  }

  async listLeaders() {
    return leaderRepo.getAll();
  }

  async removeLeader(id: bigint) {
    const existing = await leaderRepo.findById(id);
    if (!existing) throw new AppError('Student leader assignment record not found', 404);
    return leaderRepo.delete(id);
  }
}