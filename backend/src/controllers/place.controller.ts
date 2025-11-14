import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { routeService } from '../services/route.service.js';

export const listPlaces = asyncHandler(async (req: Request, res: Response) => {
  const places = await routeService.listPlaces(req.query.routeId as string | undefined);
  res.json({ data: places });
});

export const bulkImportPlaces = asyncHandler(async (req: Request, res: Response) => {
  const places = await routeService.importPlaces(req.body);
  res.status(201).json({ data: places, count: places.length });
});
