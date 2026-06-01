import { z } from 'zod';

export const syncSchema = z.object({
  name: z.string().min(1).optional(),
});
