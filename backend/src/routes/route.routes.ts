import { Router } from 'express';
import { listRoutes, createRoute } from '../controllers/route.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';
import { validateBody } from '../middlewares/validation.middleware.js';
import { createRouteSchema } from '../schemas/route.schema.js';

const router = Router();

router.get('/', requireAuth, listRoutes);
router.post('/', requireAuth, requireRole('admin'), validateBody(createRouteSchema), createRoute);

export default router;
