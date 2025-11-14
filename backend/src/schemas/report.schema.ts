import { z } from 'zod';

export const reportQuerySchema = z.object({
  date: z.string().datetime().optional(),
});
