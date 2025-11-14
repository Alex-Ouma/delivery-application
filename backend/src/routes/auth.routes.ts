import { Router } from 'express';
import {
  registerRider,
  listUsers,
  login,
  refreshToken,
  deactivateUser,
  storeFcmToken,
} from '../controllers/auth.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';
import { validateBody, validateParams } from '../middlewares/validation.middleware.js';
import {
  registerRiderSchema,
  loginSchema,
  refreshSchema,
  userIdParamSchema,
  fcmTokenSchema,
} from '../schemas/auth.schema.js';

const router = Router();

router.post(
  '/register',
  requireAuth,
  requireRole('admin'),
  validateBody(registerRiderSchema),
  registerRider,
);
router.get('/', requireAuth, requireRole('admin'), listUsers);
router.post('/login', validateBody(loginSchema), login);
router.post('/refresh', validateBody(refreshSchema), refreshToken);
router.post(
  '/:id/deactivate',
  requireAuth,
  requireRole('admin'),
  validateParams(userIdParamSchema),
  deactivateUser,
);
router.post('/fcm-token', requireAuth, validateBody(fcmTokenSchema), storeFcmToken);

export default router;
