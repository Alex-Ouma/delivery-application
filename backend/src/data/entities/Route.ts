import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from './BaseEntity.js';
import { Place } from './Place.js';

@Entity({ name: 'routes' })
export class Route extends BaseEntity {
  @Column({ type: 'varchar', length: 120, unique: true, name: 'route_name' })
  routeName!: string;

  @OneToMany(() => Place, (place) => place.route)
  places!: Place[];
}
