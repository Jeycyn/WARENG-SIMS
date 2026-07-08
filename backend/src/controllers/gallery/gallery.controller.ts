import { Request, Response } from 'express';
import { GalleryService } from '../../services/gallery.service';
import { catchAsync } from '../../utils/catchAsync';

const galleryService = new GalleryService();

export class GalleryController {
  public create = catchAsync(async (req: Request, res: Response) => {
    const result = await galleryService.addMedia(req.body, req.file);
    res.status(201).json({
      success: true,
      message: 'Media resource saved to school gallery portfolio',
      data: result,
    });
  });

  public getAll = catchAsync(async (req: Request, res: Response) => {
    const album = req.query.album as string | undefined;
    const data = await galleryService.listMedia(album);
    res.status(200).json({
      success: true,
      message: 'Gallery media catalog fetched successfully',
      data,
    });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    await galleryService.removeMedia(id);
    res.status(200).json({
      success: true,
      message: 'Media resource successfully purged from system storage',
    });
  });
}