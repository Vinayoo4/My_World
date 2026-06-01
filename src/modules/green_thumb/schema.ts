import { z } from 'zod';

export const green_thumbSchema = z.object({
  name: z.string().min(1).optional(),
});
