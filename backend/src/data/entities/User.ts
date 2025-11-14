import { Entity, Column, Index, OneToMany } from 'typeorm';
import { BaseEntity } from './BaseEntity.js';
import { Job } from './Job.js';

export type UserRole = 'admin' | 'rider';
export type UserStatus = 'active' | 'inactive';

@Entity({ name: 'users' })
export class User extends BaseEntity {
  @Column({ type: 'varchar', length: 120 })
  name!: string;

  @Index('idx_users_phone', { unique: true })
  @Column({ type: 'varchar', length: 20 })
  phone!: string;

  @Index('idx_users_email', { unique: true, where: 'email IS NOT NULL' })
  @Column({ type: 'varchar', length: 160, nullable: true })
  email?: string | null;

  @Column({ type: 'varchar', length: 255, name: 'password_hash' })
  passwordHash!: string;

  @Column({ type: 'varchar', length: 20 })
  role!: UserRole;

  @Column({ type: 'varchar', length: 20, default: 'active' })
  status!: UserStatus;

  @Column({ type: 'varchar', length: 255, nullable: true, name: 'fcm_token' })
  fcmToken?: string | null;

  @OneToMany(() => Job, (job) => job.assignedTo)
  jobs!: Job[];
}
