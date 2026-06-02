import { z } from 'zod';

export const reflection_studioSchema = z.object({
  name: z.string().min(1).optional(),
});
