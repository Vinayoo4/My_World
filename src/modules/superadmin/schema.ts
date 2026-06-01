import { z } from 'zod';

export const superadminSchema = z.object({
  name: z.string().min(1).optional(),
});
