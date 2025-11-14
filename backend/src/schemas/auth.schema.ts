import { z } from 'zod';

export const registerRiderSchema = z.object({
  name: z.string().min(2),
  phone: z.string().min(6),
  email: z.string().email().optional().nullable(),
  password: z.string().min(6),
});

export const loginSchema = z.object({
  username: z.string().min(3),
  password: z.string().min(6),
});

export const refreshSchema = z.object({
  refreshToken: z.string().min(10),
});

export const userIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const fcmTokenSchema = z.object({
  fcmToken: z.string().min(1).nullable(),
});
