import { AchievementRepository } from '../repositories/achievement.repository';
import { AppError } from '../utils/appError';

const achievementRepo = new AchievementRepository();

export class AchievementService {
  async logAchievement(data: any, imageFilename?: string) {
    const payload = { ...data };
    if (imageFilename) payload.image = `/uploads/${imageFilename}`;
    return achievementRepo.create(payload);
  }

  async listAchievements() {
    return achievementRepo.getAll();
  }

  async removeAchievement(id: bigint) {
    const existing = await achievementRepo.findById(id);
    if (!existing) throw new AppError('Achievement record not found', 404);
    return achievementRepo.delete(id);
  }
}