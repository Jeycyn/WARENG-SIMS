import { HomepageRepository } from './repositories/homepage.repository';

const homepageRepo = new HomepageRepository();

export class HomepageService {
  async getHomepage() {
    const data = await homepageRepo.getSettings();
    if (!data) {
      // Return fresh empty defaults to frontend if db row doesn't exist yet
      return { heroTitle: 'Welcome to Our School', heroSubtitle: '', heroDescription: '' };
    }
    return data;
  }

  async updateHomepage(data: any, heroImageFile?: string) {
    const existing = await homepageRepo.getSettings();
    const payload = { ...data };
    
    if (heroImageFile) {
      payload.heroImage = `/uploads/${heroImageFile}`;
    }

    if (existing) {
      return homepageRepo.updateSettings(existing.id, payload);
    } else {
      return homepageRepo.createSettings(payload);
    }
  }
}