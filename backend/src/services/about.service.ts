import { AboutRepository } from '../repositories/about.repository';

const aboutRepo = new AboutRepository();

export class AboutService {
  async getAbout() {
    const data = await aboutRepo.getSettings();
    return data || {};
  }

  async updateAbout(data: any, principalPhotoFile?: string) {
    const existing = await aboutRepo.getSettings();
    const payload = { ...data };

    if (principalPhotoFile) {
      payload.principalPhoto = `/uploads/${principalPhotoFile}`;
    }

    if (existing) {
      return aboutRepo.updateSettings(existing.id, payload);
    } else {
      return aboutRepo.createSettings(payload);
    }
  }
}