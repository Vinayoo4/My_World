import { z } from 'zod';

export const marketing_toolsSchema = z.object({
  name: z.string().min(1).optional(),
});
