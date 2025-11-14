import { Repository } from 'typeorm';
import { AppDataSource } from '../data/data-source.js';
import { Place } from '../data/entities/Place.js';

class PlaceRepository {
  private repository: Repository<Place>;

  constructor() {
    this.repository = AppDataSource.getRepository(Place);
  }

  create(data: Partial<Place>) {
    const place = this.repository.create(data);
    return this.repository.save(place);
  }

  bulkInsert(data: Partial<Place>[]) {
    const places = this.repository.create(data);
    return this.repository.save(places);
  }

  listByRoute(routeId?: string) {
    return this.repository.find({
      where: routeId ? { routeId } : {},
      order: { name: 'ASC' },
      relations: ['route'],
    });
  }

  findById(id: string) {
    return this.repository.findOne({ where: { id }, relations: ['route'] });
  }
}

export const placeRepository = new PlaceRepository();
