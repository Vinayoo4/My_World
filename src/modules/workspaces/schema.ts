import { z } from 'zod';

export const workspacesSchema = z.object({
  name: z.string().min(1).optional(),
});
