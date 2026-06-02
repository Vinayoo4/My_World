import { z } from 'zod';

export const webhooksSchema = z.object({
  name: z.string().min(1).optional(),
});
