import { z } from 'zod';

export const notificationsSchema = z.object({
  name: z.string().min(1).optional(),
});
