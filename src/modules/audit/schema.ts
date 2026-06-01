import { z } from 'zod';

export const auditSchema = z.object({
  name: z.string().min(1).optional(),
});
