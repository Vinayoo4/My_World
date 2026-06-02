import { z } from 'zod';

export const code_spaceSchema = z.object({
  name: z.string().min(1).optional(),
});
