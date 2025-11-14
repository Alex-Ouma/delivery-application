import { z } from 'zod';
import apiClient from './api';
import { jobSchema } from '@delivery/shared';

const jobListResponseSchema = z.object({ data: z.array(jobSchema) });
const jobResponseSchema = z.object({ data: jobSchema });

export interface JobFilters {
  status?: string[];
}

export const jobsService = {
  async list(filters: JobFilters = {}) {
    const params = new URLSearchParams();
    if (filters.status?.length) {
      params.set('status', filters.status.join(','));
    }

    const response = await apiClient.get('/jobs', { params });
    return jobListResponseSchema.parse(response.data).data;
  },
  async updateStatus(jobId: string, status: string) {
    const response = await apiClient.post(`/jobs/${jobId}/status`, { status });
    return jobResponseSchema.parse(response.data).data;
  },
};
