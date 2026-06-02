import { z } from 'zod';

export const vibe_resumeSchema = z.object({
  name: z.string().min(1).optional(),
});
