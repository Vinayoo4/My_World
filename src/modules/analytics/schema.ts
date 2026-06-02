import { z } from 'zod';

export const analyticsSchema = z.object({
  name: z.string().min(1).optional(),
});
