import { z } from 'zod';

export const posSchema = z.object({
  name: z.string().min(1).optional(),
});
