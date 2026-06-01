import { z } from 'zod';

export const snippet_collectorSchema = z.object({
  name: z.string().min(1).optional(),
});
