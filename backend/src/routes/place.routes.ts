import { Router } from 'express';
import { listPlaces, bulkImportPlaces } from '../controllers/place.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';
import { validateBody, validateQuery } from '../middlewares/validation.middleware.js';
import { importPlacesSchema, listPlacesQuerySchema } from '../schemas/route.schema.js';

const router = Router();

router.get('/', requireAuth, validateQuery(listPlacesQuerySchema), listPlaces);
router.post('/import', requireAuth, requireRole('admin'), validateBody(importPlacesSchema), bulkImportPlaces);

export default router;
