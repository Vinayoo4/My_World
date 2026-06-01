import { z } from 'zod';

export const billingSchema = z.object({
  name: z.string().min(1).optional(),
});
