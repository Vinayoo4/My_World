import { z } from 'zod';

export const campaignsSchema = z.object({
  name: z.string().min(1).optional(),
});
