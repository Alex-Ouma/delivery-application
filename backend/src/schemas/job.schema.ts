import { z } from 'zod';

export const createJobSchema = z.object({
  type: z.enum(['collection', 'delivery']),
  placeId: z.string().uuid(),
  assignedToId: z.string().uuid(),
  description: z.string().max(255).optional(),
  dueAt: z.string().datetime().optional().nullable(),
});

export const assignJobSchema = z.object({
  assignedToId: z.string().uuid(),
});

export const jobIdParamSchema = z.object({
  id: z.string().uuid(),
});

export const statusUpdateSchema = z.object({
  status: z.enum(['pending', 'in_progress', 'completed', 'cancelled']),
});

export const listJobsQuerySchema = z.object({
  status: z.string().optional(),
});
