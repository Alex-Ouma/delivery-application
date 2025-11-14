import { Router } from 'express';
import {
  createJob,
  assignJob,
  listJobs,
  getJob,
  updateJobStatus,
  listMyJobs,
  listJobEvents,
} from '../controllers/jobs.controller.js';
import { requireAuth, requireRole } from '../middlewares/auth.middleware.js';
import { validateBody, validateParams, validateQuery } from '../middlewares/validation.middleware.js';
import {
  createJobSchema,
  assignJobSchema,
  jobIdParamSchema,
  statusUpdateSchema,
  listJobsQuerySchema,
} from '../schemas/job.schema.js';

const router = Router();

router.get('/', requireAuth, requireRole('admin'), validateQuery(listJobsQuerySchema), listJobs);
router.get('/my', requireAuth, listMyJobs);
router.post('/', requireAuth, requireRole('admin'), validateBody(createJobSchema), createJob);
router.get('/:id', requireAuth, validateParams(jobIdParamSchema), getJob);
router.get('/:id/events', requireAuth, requireRole('admin'), validateParams(jobIdParamSchema), listJobEvents);
router.post(
  '/:id/assign',
  requireAuth,
  requireRole('admin'),
  validateParams(jobIdParamSchema),
  validateBody(assignJobSchema),
  assignJob,
);
router.post(
  '/:id/status',
  requireAuth,
  validateParams(jobIdParamSchema),
  validateBody(statusUpdateSchema),
  updateJobStatus,
);

export default router;
