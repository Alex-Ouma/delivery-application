import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { routeService } from '../services/route.service.js';

export const listRoutes = asyncHandler(async (_req: Request, res: Response) => {
  const routes = await routeService.listRoutes();
  res.json({ data: routes });
});

export const createRoute = asyncHandler(async (req: Request, res: Response) => {
  const route = await routeService.createRoute(req.body.routeName);
  res.status(201).json({ data: route });
});
