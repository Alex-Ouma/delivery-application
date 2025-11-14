import 'reflect-metadata';
import { DataSource } from 'typeorm';
import env from '../config/env.js';
import { User } from './entities/User.js';
import { Route } from './entities/Route.js';
import { Place } from './entities/Place.js';
import { Job } from './entities/Job.js';
import { JobEvent } from './entities/JobEvent.js';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: env.DATABASE_URL,
  entities: [User, Route, Place, Job, JobEvent],
  synchronize: false,
  logging: env.NODE_ENV === 'development',
  migrations: ['dist/migrations/*.js'],
  migrationsTableName: 'migrations',
});

export async function initDataSource(): Promise<DataSource> {
  if (AppDataSource.isInitialized) {
    return AppDataSource;
  }

  return AppDataSource.initialize();
}
