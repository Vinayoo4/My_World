import { z } from 'zod';

export const draftsSchema = z.object({
  name: z.string().min(1).optional(),
});
