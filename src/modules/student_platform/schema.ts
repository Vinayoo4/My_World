import { z } from 'zod';

export const student_platformSchema = z.object({
  name: z.string().min(1).optional(),
});
