import { prisma } from '../config/database';

export class InquiryRepository {
  async create(data: any) {
    return prisma.inquiry.create({ data });
  }

  async getAll() {
    return prisma.inquiry.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: bigint) {
    return prisma.inquiry.findUnique({ where: { id } });
  }

  async updateStatus(id: bigint, isReviewed: boolean) {
    return prisma.inquiry.update({
      where: { id },
      data: { isReviewed },
    });
  }

  async delete(id: bigint) {
    return prisma.inquiry.delete({ where: { id } });
  }
}