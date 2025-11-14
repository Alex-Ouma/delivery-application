import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asyncHandler.js';
import { jobService } from '../services/job.service.js';
import { AuthenticatedRequest } from '../middlewares/auth.middleware.js';
import { JobStatus } from '../data/entities/Job.js';

export const createJob = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const job = await jobService.createJob(req.body, req.user?.id);
  res.status(201).json({ data: job });
});

export const assignJob = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  const job = await jobService.assignJob(req.params.id, req.body.assignedToId, req.user?.id);
  res.json({ data: job });
});

const allowedStatuses: readonly JobStatus[] = ['pending', 'in_progress', 'completed', 'cancelled'];

function isJobStatus(value: string): value is JobStatus {
  return (allowedStatuses as readonly string[]).includes(value);
}

export const listJobs = asyncHandler(async (req: Request, res: Response) => {
  const statusQuery = req.query.status as string | undefined;
  const statuses = statusQuery
    ? (statusQuery
        .split(',')
        .map((status) => status.trim())
        .filter((status): status is JobStatus => isJobStatus(status)) || undefined)
    : undefined;

  const jobs = await jobService.listJobs(statuses);
  res.json({ data: jobs });
});

export const getJob = asyncHandler(async (req: Request, res: Response) => {
  const job = await jobService.getJob(req.params.id);
  res.json({ data: job });
});

export const updateJobStatus = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Authentication required' });
  }

  const job = await jobService.updateStatus(req.params.id, req.body.status, req.user);
  res.json({ data: job });
});

export const listMyJobs = asyncHandler(async (req: AuthenticatedRequest, res: Response) => {
  if (!req.user) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  const jobs = await jobService.listRiderJobs(req.user.id);
  res.json({ data: jobs });
});

export const listJobEvents = asyncHandler(async (req: Request, res: Response) => {
  const events = await jobService.listJobEvents(req.params.id);
  res.json({ data: events });
});
