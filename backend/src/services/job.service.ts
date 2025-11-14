import dayjs from 'dayjs';
import { jobRepository } from '../repositories/JobRepository.js';
import { userRepository } from '../repositories/UserRepository.js';
import { placeRepository } from '../repositories/PlaceRepository.js';
import { jobEventRepository } from '../repositories/JobEventRepository.js';
import { AppError } from '../utils/AppError.js';
import { Job } from '../data/entities/Job.js';

class JobService {
  async createJob(payload: {
    type: Job['type'];
    placeId: string;
    assignedToId: string;
    description?: string;
    dueAt?: string | null;
  }, createdById?: string) {
    const [rider, place] = await Promise.all([
      userRepository.findById(payload.assignedToId),
      placeRepository.findById(payload.placeId),
    ]);

    if (!rider || rider.role !== 'rider') {
      throw new AppError('Assigned user is invalid', 400);
    }

    if (rider.status !== 'active') {
      throw new AppError('Assigned rider is inactive', 400);
    }

    if (!place) {
      throw new AppError('Place not found', 404);
    }

    const job = await jobRepository.create({
      type: payload.type,
      placeId: place.id,
      assignedToId: rider.id,
      description: payload.description,
      dueAt: payload.dueAt ? dayjs(payload.dueAt).toDate() : null,
      status: 'pending',
    });

    await jobEventRepository.create({
      jobId: job.id,
      eventType: 'status_change',
      payload: { status: 'pending' },
      createdById: createdById ?? null,
    });

    return jobRepository.findById(job.id);
  }

  assignJob(jobId: string, riderId: string, actorId?: string) {
    return this.updateAssignment(jobId, riderId, actorId);
  }

  async updateAssignment(jobId: string, riderId: string, actorId?: string) {
    const [job, rider] = await Promise.all([
      jobRepository.findById(jobId),
      userRepository.findById(riderId),
    ]);

    if (!job) {
      throw new AppError('Job not found', 404);
    }

    if (['completed', 'cancelled'].includes(job.status)) {
      throw new AppError('Cannot reassign completed or cancelled job', 400);
    }

    if (!rider || rider.role !== 'rider') {
      throw new AppError('Assigned user is invalid', 400);
    }

    if (job.assignedToId === rider.id) {
      return job;
    }

    await jobRepository.updateAssignee(jobId, rider.id);
    await jobEventRepository.create({
      jobId,
      eventType: 'note',
      payload: { message: `Job reassigned to ${rider.name}` },
      createdById: actorId ?? null,
    });

    return jobRepository.findById(jobId);
  }

  listJobs(statuses?: Job['status'][]) {
    return jobRepository.listByStatus(statuses);
  }

  getJob(jobId: string) {
    return jobRepository.findById(jobId);
  }

  async updateStatus(jobId: string, status: Job['status'], actor: { id: string; role: string }) {
    const job = await jobRepository.findById(jobId);

    if (!job) {
      throw new AppError('Job not found', 404);
    }

    if (actor.role === 'rider' && job.assignedToId !== actor.id) {
      throw new AppError('You are not assigned to this job', 403);
    }

    if (actor.role === 'rider' && !['in_progress', 'completed'].includes(status)) {
      throw new AppError('Riders can only update job progress', 403);
    }

    if (job.status === status) {
      return job;
    }

    const timestamps: Partial<Pick<Job, 'timeCollected' | 'timeDelivered'>> = {};

    if (status === 'in_progress' && !job.timeCollected) {
      timestamps.timeCollected = new Date();
    }

    if (status === 'completed' && !job.timeDelivered) {
      timestamps.timeDelivered = new Date();
    }

    await jobEventRepository.create({
      jobId,
      eventType: 'status_change',
      payload: { from: job.status, to: status },
      createdById: actor.id,
    });

    return jobRepository.updateStatus(jobId, status, timestamps);
  }

  listJobEvents(jobId: string) {
    return jobEventRepository.listForJob(jobId);
  }

  listRiderJobs(riderId: string) {
    return jobRepository.listByRider(riderId);
  }
}

export const jobService = new JobService();
