import { Repository } from 'typeorm';
import { AppDataSource } from '../data/data-source.js';
import { Route } from '../data/entities/Route.js';

class RouteRepository {
  private repository: Repository<Route>;

  constructor() {
    this.repository = AppDataSource.getRepository(Route);
  }

  create(data: Partial<Route>) {
    const route = this.repository.create(data);
    return this.repository.save(route);
  }

  list() {
    return this.repository.find({ relations: ['places'], order: { routeName: 'ASC' } });
  }

  findById(id: string) {
    return this.repository.findOne({ where: { id } });
  }
}

export const routeRepository = new RouteRepository();
