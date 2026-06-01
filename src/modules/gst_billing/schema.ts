import { z } from 'zod';

export const gst_billingSchema = z.object({
  name: z.string().min(1).optional(),
});
