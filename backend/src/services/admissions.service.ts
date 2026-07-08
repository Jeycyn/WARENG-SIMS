import { AdmissionsRepository } from '../repositories/admissions.repository';
import { AppError } from '../utils/appError';
import { ApplicationStatus } from '@prisma/client';

const admissionsRepo = new AdmissionsRepository();

export class AdmissionsService {
  async submitApplication(data: any, files?: Express.Multer.File[]) {
    // Generate an immutable unique application reference tracker string (e.g., WRG/2026/XXXXX)
    const uniqueId = Math.floor(10000 + Math.random() * 90000);
    const currentYear = new Date().getFullYear();
    const applicationNumber = `WRG/${currentYear}/${uniqueId}`;

    const documentPaths = files ? files.map(file => `/uploads/${file.filename}`) : [];

    const payload = {
      ...data,
      applicationNumber,
      documents: JSON.stringify(documentPaths),
    };

    return admissionsRepo.createApplication(payload);
  }

  async getStatus(applicationNumber: string) {
    const record = await admissionsRepo.findByApplicationNumber(applicationNumber);
    if (!record) {
      throw new AppError('No application found with that specific registration number', 404);
    }
    return {
      applicationNumber: record.applicationNumber,
      firstName: record.firstName,
      lastName: record.lastName,
      status: record.status,
      remarks: record.remarks,
      submittedAt: record.submittedAt,
    };
  }

  async listAll() {
    return admissionsRepo.getAllApplications();
  }

  async updateApplicationStatus(id: bigint, status: string, remarks?: string) {
    const existing = await admissionsRepo.findById(id);
    if (!existing) throw new AppError('Application files not found', 404);

    return admissionsRepo.updateStatus(id, status as ApplicationStatus, remarks);
  }
}