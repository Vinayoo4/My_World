import { z } from 'zod';

export const dentalSchema = z.object({
  name: z.string().min(1).optional(),
});
