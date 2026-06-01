import { z } from 'zod';

export const agencySchema = z.object({
  name: z.string().min(1).optional(),
});
