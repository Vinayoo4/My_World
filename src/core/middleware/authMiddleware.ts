import { Request, Response, NextFunction } from 'express';
import { AppError } from '../errors/AppError';
import { verifyToken, isTokenDenylisted } from '../auth';

export const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Not authenticated.', 401);
    }

    const token = authHeader.split(' ')[1];

    if (await isTokenDenylisted(token)) {
      throw new AppError('Token invalid.', 401);
    }

    const decoded = await verifyToken(token);
    (req as any).user = decoded;
    (req as any).token = token;

    next();
  } catch (error) {
    next(new AppError('Not authenticated.', 401));
  }
};
