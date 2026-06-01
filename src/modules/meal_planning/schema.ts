import { z } from 'zod';

export const meal_planningSchema = z.object({
  name: z.string().min(1).optional(),
});
