import { z } from 'zod';

export const communitySchema = z.object({
  name: z.string().min(1).optional(),
});
