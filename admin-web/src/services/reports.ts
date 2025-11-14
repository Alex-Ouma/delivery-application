import { z } from 'zod';
import apiClient from './api';
import { jobSchema } from '@delivery/shared';

const reportResponseSchema = z.object({ data: z.array(jobSchema) });

export const reportsService = {
  async getDaily(date: string) {
    const response = await apiClient.get('/reports/daily', { params: { date } });
    return reportResponseSchema.parse(response.data).data;
  },
  async getWeekly(date: string) {
    const response = await apiClient.get('/reports/weekly', { params: { date } });
    return reportResponseSchema.parse(response.data).data;
  },
};
