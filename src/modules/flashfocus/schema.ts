import { z } from 'zod';

export const flashfocusSchema = z.object({
  name: z.string().min(1).optional(),
});
