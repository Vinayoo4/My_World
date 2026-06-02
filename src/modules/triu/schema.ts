import { z } from 'zod';

export const triuSchema = z.object({
  name: z.string().min(1).optional(),
});
