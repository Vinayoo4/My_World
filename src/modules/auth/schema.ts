import { z } from 'zod';

export const authRegisterSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  username: z.string().min(3),
});

export const authLoginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

export const authRefreshSchema = z.object({
  refreshToken: z.string(),
});
