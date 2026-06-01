import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';

const store = new Map<string, { count: number; timestamp: number }>();

export const rateLimiter = (limit: number, windowMs: number) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = req.ip || req.connection.remoteAddress || 'unknown';
    const now = Date.now();

    const record = store.get(ip);
    if (!record) {
      store.set(ip, { count: 1, timestamp: now });
      return next();
    }

    if (now - record.timestamp > windowMs) {
      store.set(ip, { count: 1, timestamp: now });
      return next();
    }

    if (record.count >= limit) {
      return next(new AppError('Too many requests, please try again later.', 429));
    }

    record.count += 1;
    next();
  };
};
