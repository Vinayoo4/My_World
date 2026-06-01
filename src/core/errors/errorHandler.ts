import { Request, Response, NextFunction } from 'express';
import { AppError } from './AppError';
import { logger } from '../logger/logger';

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    logger.error(`[AppError] ${err.statusCode} - ${err.message}`);
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
    });
  }

  logger.error(`[Unexpected Error] ${err.name}: ${err.message}`);
  logger.error(err.stack || '');

  const statusCode = 500;
  const message = 'Internal Server Error';

  return res.status(statusCode).json({
    status: 'error',
    message: process.env.NODE_ENV === 'production' ? message : err.message,
  });
};
