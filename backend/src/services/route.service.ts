import { routeRepository } from '../repositories/RouteRepository.js';
import { placeRepository } from '../repositories/PlaceRepository.js';
import { AppError } from '../utils/AppError.js';

class RouteService {
  listRoutes() {
    return routeRepository.list();
  }

  async createRoute(routeName: string) {
    const normalized = routeName.trim();
    if (!normalized) {
      throw new AppError('Route name is required', 400);
    }

    const existing = (await routeRepository.list()).find(
      (route) => route.routeName.toLowerCase() === normalized.toLowerCase(),
    );

    if (existing) {
      throw new AppError('Route already exists', 409);
    }

    return routeRepository.create({ routeName: normalized });
  }

  listPlaces(routeId?: string) {
    return placeRepository.listByRoute(routeId);
  }

  async importPlaces(entries: Array<{ name: string; routeId: string; latitude?: number; longitude?: number }>) {
    if (entries.length === 0) {
      throw new AppError('No places provided', 400);
    }

    const routeIds = Array.from(new Set(entries.map((entry) => entry.routeId)));
    const routes = await Promise.all(routeIds.map((id) => routeRepository.findById(id)));

    if (routes.some((route) => !route)) {
      throw new AppError('One or more routes not found', 404);
    }

    return placeRepository.bulkInsert(entries);
  }
}

export const routeService = new RouteService();
