import { z } from 'zod';

export const clientsSchema = z.object({
  name: z.string().min(1).optional(),
});
