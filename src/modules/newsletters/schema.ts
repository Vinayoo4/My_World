import { z } from 'zod';

export const newslettersSchema = z.object({
  name: z.string().min(1).optional(),
});
