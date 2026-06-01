import { z } from 'zod';

export const code_canvasSchema = z.object({
  name: z.string().min(1).optional(),
});
