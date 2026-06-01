import { z } from 'zod';

export const integrationsSchema = z.object({
  name: z.string().min(1).optional(),
});
