import { prisma } from '../config/database';
import { ApplicationStatus } from '@prisma/client';

export class AdmissionsRepository {
  async createApplication(data: any) {
    return prisma.admissionApplication.create({ data });
  }

  async findByApplicationNumber(applicationNumber: string) {
    return prisma.admissionApplication.findUnique({
      where: { applicationNumber },
    });
  }

  async findById(id: bigint) {
    return prisma.admissionApplication.findUnique({ where: { id } });
  }

  async getAllApplications() {
    return prisma.admissionApplication.findMany({
      orderBy: { submittedAt: 'desc' },
    });
  }

  async updateStatus(id: bigint, status: ApplicationStatus, remarks?: string) {
    return prisma.admissionApplication.update({
      where: { id },
      data: { status, remarks },
    });
  }
}