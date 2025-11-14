import { Entity, Column, ManyToOne, Index } from 'typeorm';
import { BaseEntity } from './BaseEntity.js';
import { Route } from './Route.js';

@Entity({ name: 'places' })
export class Place extends BaseEntity {
  @Index('idx_places_name_route', { unique: true })
  @Column({ type: 'varchar', length: 160 })
  name!: string;

  @ManyToOne(() => Route, (route) => route.places, { nullable: false })
  route!: Route;

  @Column({ type: 'uuid', name: 'route_id' })
  routeId!: string;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  latitude?: number | null;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  longitude?: number | null;
}
