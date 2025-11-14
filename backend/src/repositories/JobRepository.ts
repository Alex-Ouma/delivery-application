import { In, Repository } from 'typeorm';
import { AppDataSource } from '../data/data-source.js';
import { Job } from '../data/entities/Job.js';

class JobRepository {
  private repository: Repository<Job>;

  constructor() {
    this.repository = AppDataSource.getRepository(Job);
  }

  create(data: Partial<Job>) {
    const job = this.repository.create(data);
    return this.repository.save(job);
  }

  findById(id: string) {
    return this.repository.findOne({ where: { id }, relations: ['place', 'assignedTo'] });
  }

  listByStatus(statuses?: Job['status'][]) {
    const values = statuses && statuses.length ? statuses : ['pending', 'in_progress', 'completed'];
    return this.repository.find({
      where: { status: In(values) },
      relations: ['place', 'assignedTo'],
      order: { timeCreated: 'DESC' },
    });
  }

  listByRider(riderId: string) {
    return this.repository.find({
      where: { assignedToId: riderId },
      relations: ['place'],
      order: { timeCreated: 'DESC' },
    });
  }

  async updateStatus(id: string, status: Job['status'], timestamps?: Partial<Pick<Job, 'timeCollected' | 'timeDelivered'>>) {
    await this.repository.update(id, { status, ...timestamps });
    return this.findById(id);
  }

  async updateAssignee(id: string, assignedToId: string) {
    await this.repository.update(id, { assignedToId });
    return this.findById(id);
  }
}

export const jobRepository = new JobRepository();
