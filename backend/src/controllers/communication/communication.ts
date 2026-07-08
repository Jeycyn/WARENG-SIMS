import { Request, Response } from 'express';
import { CommunicationService } from '../../services/communication.service';
import { catchAsync } from '../../utils/catchAsync';

const commsService = new CommunicationService();

export class CommunicationController {
  // Inquiry Endpoint Execution
  public postInquiry = catchAsync(async (req: Request, res: Response) => {
    const result = await commsService.submitInquiry(req.body);
    res.status(201).json({ success: true, message: 'Message dropped successfully. Our team will look into it.', data: result });
  });

  public getInquiries = catchAsync(async (req: Request, res: Response) => {
    const data = await commsService.listInquiries();
    res.status(200).json({ success: true, message: 'All ticketing inquiries loaded', data });
  });

  public patchInquiryState = catchAsync(async (req: Request, res: Response) => {
    const id = BigInt(req.params.id);
    const { isReviewed } = req.body;
    const result = await commsService.toggleInquiryStatus(id, !!isReviewed);
    res.status(200).json({ success: true, message: 'Inquiry review marking refreshed', data: result });
  });

  public dropInquiry = catchAsync(async (req: Request, res: Response) => {
    await commsService.purgeInquiry(BigInt(req.params.id));
    res.status(200).json({ success: true, message: 'Inquiry removed cleanly' });
  });

  // Footer Dynamic Operations
  public fetchFooter = catchAsync(async (req: Request, res: Response) => {
    const data = await commsService.getFooterData();
    res.status(200).json({ success: true, message: 'Active site branding metadata extracted', data });
  });

  public updateFooter = catchAsync(async (req: Request, res: Response) => {
    const result = await commsService.patchFooterData(req.body);
    res.status(200).json({ success: true, message: 'Site metadata parameters updated cleanly', data: result });
  });
}