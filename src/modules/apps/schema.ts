import { z } from 'zod';

export const appsSchema = z.object({
  name: z.string().min(1).optional(),
});
