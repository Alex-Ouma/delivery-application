import { Entity, Column, ManyToOne, JoinColumn, CreateDateColumn } from 'typeorm';
import { BaseEntity } from './BaseEntity.js';
import { Job } from './Job.js';
import { User } from './User.js';

export type JobEventType =
  | 'status_change'
  | 'note'
  | 'delay_alert';

@Entity({ name: 'job_events' })
export class JobEvent extends BaseEntity {
  @ManyToOne(() => Job, (job) => job.events, { nullable: false })
  @JoinColumn({ name: 'job_id' })
  job!: Job;

  @Column({ type: 'uuid', name: 'job_id' })
  jobId!: string;

  @ManyToOne(() => User, { nullable: true })
  @JoinColumn({ name: 'created_by' })
  createdBy?: User | null;

  @Column({ type: 'uuid', name: 'created_by', nullable: true })
  createdById?: string | null;

  @Column({ type: 'varchar', length: 50, name: 'event_type' })
  eventType!: JobEventType;

  @Column({ type: 'jsonb', nullable: true })
  payload?: Record<string, unknown> | null;

  @CreateDateColumn({ name: 'event_time' })
  eventTime!: Date;
}
