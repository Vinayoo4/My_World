import { z } from 'zod';

export const snap_code_shopSchema = z.object({
  name: z.string().min(1).optional(),
});
