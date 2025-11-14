import { z } from 'zod';
import { placeSchema } from './place';

export const routeSchema = z.object({
  id: z.string().uuid(),
  routeName: z.string().min(1),
  places: z.array(placeSchema).optional(),
});

export type Route = z.infer<typeof routeSchema>;
