import { AppDataSource } from '../data/data-source.js';
import { Job } from '../data/entities/Job.js';
import dayjs from 'dayjs';

class ReportService {
  async getDailyReport(date = dayjs()): Promise<unknown[]> {
    const start = date.startOf('day').toDate();
    const end = date.endOf('day').toDate();

    return AppDataSource.getRepository(Job)
      .createQueryBuilder('job')
      .leftJoinAndSelect('job.assignedTo', 'rider')
      .leftJoinAndSelect('job.place', 'place')
      .where('job.timeCreated BETWEEN :start AND :end', { start, end })
      .orderBy('job.timeCreated', 'DESC')
      .getMany();
  }

  async getWeeklyReport(date = dayjs()): Promise<unknown[]> {
    const start = date.startOf('week').toDate();
    const end = date.endOf('week').toDate();

    return AppDataSource.getRepository(Job)
      .createQueryBuilder('job')
      .leftJoinAndSelect('job.assignedTo', 'rider')
      .leftJoinAndSelect('job.place', 'place')
      .where('job.timeCreated BETWEEN :start AND :end', { start, end })
      .orderBy('job.timeCreated', 'DESC')
      .getMany();
  }
}

export const reportService = new ReportService();
