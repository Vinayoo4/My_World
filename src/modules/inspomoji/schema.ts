import { z } from 'zod';

export const inspomojiSchema = z.object({
  name: z.string().min(1).optional(),
});
