import { z } from 'zod';

export const slugSchema = z.object({
  name: z.string().min(1).optional(),
});
