import { z } from 'zod';
import apiClient from './api';
import { userSchema } from '@delivery/shared';

const usersResponseSchema = z.object({ data: z.array(userSchema) });
const registerResponseSchema = z.object({ data: userSchema });

export const usersService = {
  async list() {
    const response = await apiClient.get('/auth');
    return usersResponseSchema.parse(response.data).data;
  },
  async register(payload: { name: string; phone: string; email?: string | null; password: string }) {
    const response = await apiClient.post('/auth/register', payload);
    return registerResponseSchema.parse(response.data).data;
  },
  async deactivate(userId: string) {
    await apiClient.post(`/auth/${userId}/deactivate`);
  },
};
