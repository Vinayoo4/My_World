import { z } from 'zod';

export const erpSchema = z.object({
  name: z.string().min(1).optional(),
});
