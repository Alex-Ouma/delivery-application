import apiClient from './api';
import { z } from 'zod';
import { userSchema } from '@delivery/shared';

const authResponseSchema = z.object({
  data: z.object({
    user: userSchema,
    accessToken: z.string(),
    refreshToken: z.string(),
  }),
});

export const authService = {
  async login(payload: { username: string; password: string }) {
    const response = await apiClient.post('/auth/login', payload);
    const parsed = authResponseSchema.parse(response.data);
    return parsed.data;
  },
};
