import { InquiryRepository } from '../repositories/inquiry.repository';
import { FooterRepository } from '../repositories/footer.repository';
import { AppError } from '../utils/appError';

const inquiryRepo = new InquiryRepository();
const footerRepo = new FooterRepository();

export class CommunicationService {
  // Inquiry Management Pipeline
  async submitInquiry(data: any) {
    return inquiryRepo.create(data);
  }

  async listInquiries() {
    return inquiryRepo.getAll();
  }

  async toggleInquiryStatus(id: bigint, isReviewed: boolean) {
    const existing = await inquiryRepo.findById(id);
    if (!existing) throw new AppError('Inquiry message record not found', 404);
    return inquiryRepo.updateStatus(id, isReviewed);
  }

  async purgeInquiry(id: bigint) {
    const existing = await inquiryRepo.findById(id);
    if (!existing) throw new AppError('Inquiry record missing', 404);
    return inquiryRepo.delete(id);
  }

  // Footer Config Layout Pipeline
  async getFooterData() {
    return footerRepo.getSettings();
  }

  async patchFooterData(data: any) {
    const activeSettings = await footerRepo.getSettings();
    return footerRepo.updateSettings(activeSettings.id, data);
  }
}