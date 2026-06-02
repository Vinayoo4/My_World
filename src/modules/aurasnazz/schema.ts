import { z } from 'zod';

export const aurasnazzSchema = z.object({
  name: z.string().min(1).optional(),
});
