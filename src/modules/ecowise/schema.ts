import { z } from 'zod';

export const ecowiseSchema = z.object({
  name: z.string().min(1).optional(),
});
