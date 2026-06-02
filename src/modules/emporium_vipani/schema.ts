import { z } from 'zod';

export const emporium_vipaniSchema = z.object({
  name: z.string().min(1).optional(),
});
