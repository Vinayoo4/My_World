import { Request, Response, NextFunction } from 'express';
import { JsonStorage } from '../storage/JsonStorage';
import { generateUuid } from '../utils/uuid';

const auditStorage = new JsonStorage<any>('audit');

export const auditLogger = (action: string, resource: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user;

    const originalSend = res.send;
    res.send = function (body) {
      res.send = originalSend;
      res.send(body);

      const isError = res.statusCode >= 400;
      if (!isError && user) {
        auditStorage.upsert({
          id: generateUuid(),
          userId: user.userId,
          userEmail: user.email,
          action,
          resource,
          resourceId: req.params.id || null,
          before: null,
          after: null,
          ip: req.ip || req.connection.remoteAddress || 'unknown',
          timestamp: new Date().toISOString()
        }).catch(err => console.error('Audit log failed', err));
      }
      return res;
    };

    next();
  };
};
