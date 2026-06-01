import { z } from 'zod';

export const gardeningSchema = z.object({
  name: z.string().min(1).optional(),
});
