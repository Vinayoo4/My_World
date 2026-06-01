import { z } from 'zod';

export const crmSchema = z.object({
  name: z.string().min(1).optional(),
});
