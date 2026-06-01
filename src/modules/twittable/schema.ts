import { z } from 'zod';

export const twittableSchema = z.object({
  name: z.string().min(1).optional(),
});
