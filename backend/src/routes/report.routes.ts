import { Router } from 'express';
import { getDailyReport, getWeeklyReport } from '../controllers/report.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';
import { validateQuery } from '../middlewares/validation.middleware.js';
import { reportQuerySchema } from '../schemas/report.schema.js';

const router = Router();

router.get('/daily', requireAuth, requireRole('admin'), validateQuery(reportQuerySchema), getDailyReport);
router.get('/weekly', requireAuth, requireRole('admin'), validateQuery(reportQuerySchema), getWeeklyReport);

export default router;
