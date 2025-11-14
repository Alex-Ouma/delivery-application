import { z } from 'zod';

export const placeSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  routeId: z.string().uuid(),
  latitude: z.number().nullable().optional(),
  longitude: z.number().nullable().optional(),
});

export type Place = z.infer<typeof placeSchema>;
