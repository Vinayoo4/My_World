import { Request, Response, NextFunction } from 'express';
import * as service from './service';

export const stats = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await service.getStats();
    res.status(200).json({ status: 'success', data });
  } catch (error) {
    next(error);
  }
};

export const forecast = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await service.getForecast();
    res.status(200).json({ status: 'success', data });
  } catch (error) {
    next(error);
  }
};

export const health = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = await service.getHealth();
    res.status(200).json({ status: 'success', data });
  } catch (error) {
    next(error);
  }
};
