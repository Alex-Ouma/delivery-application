import { z } from 'zod';

export const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  phone: z.string().min(6),
  email: z.string().email().nullable().optional(),
  role: z.enum(['admin', 'rider']),
  status: z.enum(['active', 'inactive']),
  fcmToken: z.string().nullable().optional(),
  createdAt: z.string(),
  updatedAt: z.string(),
});

export type User = z.infer<typeof userSchema>;
