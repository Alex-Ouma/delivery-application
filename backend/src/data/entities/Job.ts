import {
  Entity,
  Column,
  ManyToOne,
  OneToMany,
  JoinColumn,
  CreateDateColumn,
  UpdateDateColumn,
} from 'typeorm';
import { BaseEntity } from './BaseEntity.js';
import { User } from './User.js';
import { Place } from './Place.js';
import { JobEvent } from './JobEvent.js';

export type JobType = 'collection' | 'delivery';
export type JobStatus = 'pending' | 'in_progress' | 'completed' | 'cancelled';

@Entity({ name: 'jobs' })
export class Job extends BaseEntity {
  @Column({ type: 'varchar', length: 20 })
  type!: JobType;

  @Column({ type: 'varchar', length: 255, nullable: true })
  description?: string | null;

  @ManyToOne(() => Place, { nullable: false })
  @JoinColumn({ name: 'place_id' })
  place!: Place;

  @Column({ type: 'uuid', name: 'place_id' })
  placeId!: string;

  @ManyToOne(() => User, (user) => user.jobs, { nullable: false })
  @JoinColumn({ name: 'assigned_to' })
  assignedTo!: User;

  @Column({ type: 'uuid', name: 'assigned_to' })
  assignedToId!: string;

  @Column({ type: 'varchar', length: 20, default: 'pending' })
  status!: JobStatus;

  @CreateDateColumn({ name: 'time_created' })
  timeCreated!: Date;

  @Column({ type: 'timestamp with time zone', name: 'time_collected', nullable: true })
  timeCollected?: Date | null;

  @Column({ type: 'timestamp with time zone', name: 'time_delivered', nullable: true })
  timeDelivered?: Date | null;

  @Column({ type: 'timestamp with time zone', name: 'due_at', nullable: true })
  dueAt?: Date | null;

  @UpdateDateColumn({ name: 'time_updated' })
  timeUpdated!: Date;

  @OneToMany(() => JobEvent, (event) => event.job)
  events!: JobEvent[];
}
