import { z } from 'zod';
import { placeSchema } from './place';
import { userSchema } from './user';

export const jobSchema = z.object({
  id: z.string().uuid(),
  type: z.enum(['collection', 'delivery']),
  status: z.enum(['pending', 'in_progress', 'completed', 'cancelled']),
  description: z.string().nullable().optional(),
  placeId: z.string().uuid(),
  place: placeSchema.optional(),
  assignedToId: z.string().uuid(),
  assignedTo: userSchema.optional(),
  timeCreated: z.string(),
  timeCollected: z.string().nullable(),
  timeDelivered: z.string().nullable(),
  dueAt: z.string().nullable().optional(),
});

export type Job = z.infer<typeof jobSchema>;
