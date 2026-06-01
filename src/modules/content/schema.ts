import { z } from 'zod';

export const contentSchema = z.object({
  name: z.string().min(1).optional(),
});
