import { z } from 'zod';

export const kanbanSchema = z.object({
  name: z.string().min(1).optional(),
});
