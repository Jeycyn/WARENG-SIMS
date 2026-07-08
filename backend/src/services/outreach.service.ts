import { OutreachRepository } from '../repositories/outreach.repository';
import { AppError } from '../utils/appError';

const outreachRepo = new OutreachRepository();

export class OutreachService {
  async listPrograms() {
    return outreachRepo.getAll();
  }

  async createProgram(data: any, filename?: string) {
    const payload = { ...data };
    if (filename) payload.coverImage = `/uploads/${filename}`;
    return outreachRepo.create(payload);
  }

  async updateProgram(id: bigint, data: any, filename?: string) {
    const existing = await outreachRepo.findById(id);
    if (!existing) throw new AppError('Outreach program entry not found', 404);

    const payload = { ...data };
    if (filename) payload.coverImage = `/uploads/${filename}`;

    return outreachRepo.update(id, payload);
  }

  async deleteProgram(id: bigint) {
    const existing = await outreachRepo.findById(id);
    if (!existing) throw new AppError('Outreach program entry not found', 404);
    return outreachRepo.delete(id);
  }
}