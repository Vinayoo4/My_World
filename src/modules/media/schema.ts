import { z } from 'zod';

export const mediaSchema = z.object({
  name: z.string().min(1).optional(),
});
