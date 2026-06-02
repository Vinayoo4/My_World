import { z } from 'zod';

export const permissionsSchema = z.object({
  name: z.string().min(1).optional(),
});
