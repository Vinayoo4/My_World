import { z } from 'zod';

export const userCreateSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  username: z.string().min(3),
  role: z.string().optional(),
});

export const userUpdateSchema = z.object({
  email: z.string().email().optional(),
  username: z.string().min(3).optional(),
  role: z.string().optional(),
});
