import { z } from 'zod';

export const mindfulnessSchema = z.object({
  name: z.string().min(1).optional(),
});
