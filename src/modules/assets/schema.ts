import { z } from 'zod';

export const assetsSchema = z.object({
  name: z.string().min(1).optional(),
});
