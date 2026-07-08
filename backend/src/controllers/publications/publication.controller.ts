import { Request, Response } from 'express';
import { PublicationService } from '../../services/publication.service';
import { catchAsync } from '../../utils/catchAsync';

const publicationService = new PublicationService();

export class PublicationController {
  public create = catchAsync(async (req: Request, res: Response) => {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };
    const result = await publicationService.uploadPublication(req.body, files);

    res.status(201).json({
      success: true,
      message: 'School publication uploaded successfully',
      data: result,
    });
  });

  public getAll = catchAsync(async (req: Request, res: Response) => {
    const type = req.query.type as 'Newsletter' | 'Magazine' | undefined;
    const data = await publicationService.listPublications(type);

    res.status(200).json({
      success: true,
      message: 'Publications catalog pulled successfully',
      data,
    });
  });

  public delete = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    await publicationService.removePublication(id);

    res.status(200).json({
      success: true,
      message: 'Publication permanently archived and deleted',
    });
  });
}