import { z } from 'zod';

export const devnoteSchema = z.object({
  name: z.string().min(1).optional(),
});
