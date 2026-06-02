import { z } from 'zod';

export const hexcoasterSchema = z.object({
  name: z.string().min(1).optional(),
});
