import { Request, Response, NextFunction } from 'express';
import * as service from './service';

export const backup = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const filename = await service.createBackup();
    res.status(200).json({ status: 'success', data: { filename } });
  } catch (error) {
    next(error);
  }
};
