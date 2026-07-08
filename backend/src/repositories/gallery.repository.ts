import { prisma } from '../config/database';

export class GalleryRepository {
  async create(data: any) {
    return prisma.gallery.create({ data });
  }

  async getAll(albumName?: string) {
    return prisma.gallery.findMany({
      where: albumName ? { albumName } : {},
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: bigint) {
    return prisma.gallery.findUnique({ where: { id } });
  }

  async delete(id: bigint) {
    return prisma.gallery.delete({ where: { id } });
  }
}