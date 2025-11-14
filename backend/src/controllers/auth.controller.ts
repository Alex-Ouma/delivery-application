import { Request, Response } from 'express';
import { authService } from '../services/auth.service.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';

export const registerRider = asyncHandler(async (req: Request, res: Response) => {
  const rider = await authService.registerRider(req.body);
  res.status(201).json({ data: rider });
});

export const listUsers = asyncHandler(async (_req: Request, res: Response) => {
  const users = await authService.listUsers();
  res.json({ data: users });
});

export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await authService.login(req.body);
  res.json({ data: { user: result.user, accessToken: result.accessToken, refreshToken: result.refreshToken } });
});

export const refreshToken = asyncHandler(async (req: Request, res: Response) => {
  const tokens = await authService.refresh(req.body.refreshToken);
  res.json({ data: tokens });
});

export const deactivateUser = asyncHandler(async (req: Request, res: Response) => {
  const user = await authService.deactivateUser(req.params.id);
  res.json({ data: user });
});

export const storeFcmToken = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  const user = await authService.recordFcmToken(req.user.id, req.body.fcmToken ?? null);
  res.json({ data: user });
});
