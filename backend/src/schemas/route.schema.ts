import { z } from 'zod';

export const createRouteSchema = z.object({
  routeName: z.string().min(2),
});

export const listPlacesQuerySchema = z.object({
  routeId: z.string().uuid().optional(),
});

export const importPlacesSchema = z.array(
  z.object({
    name: z.string().min(1),
    routeId: z.string().uuid(),
    latitude: z.number().optional(),
    longitude: z.number().optional(),
  }),
);
