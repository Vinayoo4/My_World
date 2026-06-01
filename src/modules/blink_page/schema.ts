import { z } from 'zod';

export const blink_pageSchema = z.object({
  name: z.string().min(1).optional(),
});
