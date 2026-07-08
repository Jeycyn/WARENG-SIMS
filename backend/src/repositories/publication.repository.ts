import { prisma } from '../config/database';

export class PublicationRepository {
  async create(data: any) {
    return prisma.publication.create({ data });
  }

  async getAll(type?: 'Newsletter' | 'Magazine') {
    return prisma.publication.findMany({
      where: type ? { type } : {},
      orderBy: { issueDate: 'desc' },
    });
  }

  async findById(id: bigint) {
    return prisma.publication.findUnique({ where: { id } });
  }

  async delete(id: bigint) {
    return prisma.publication.delete({ where: { id } });
  }
}