import { Repository } from 'typeorm';
import { AppDataSource } from '../data/data-source.js';
import { JobEvent } from '../data/entities/JobEvent.js';

class JobEventRepository {
  private repository: Repository<JobEvent>;

  constructor() {
    this.repository = AppDataSource.getRepository(JobEvent);
  }

  create(data: Partial<JobEvent>) {
    const event = this.repository.create(data);
    return this.repository.save(event);
  }

  listForJob(jobId: string) {
    return this.repository.find({ where: { jobId }, order: { eventTime: 'DESC' } });
  }
}

export const jobEventRepository = new JobEventRepository();
