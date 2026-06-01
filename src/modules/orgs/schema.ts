import { z } from 'zod';

export const orgsSchema = z.object({
  name: z.string().min(1).optional(),
});
