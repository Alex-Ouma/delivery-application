import { Repository } from 'typeorm';
import { AppDataSource } from '../data/data-source.js';
import { User } from '../data/entities/User.js';

class UserRepository {
  private repository: Repository<User>;

  constructor() {
    this.repository = AppDataSource.getRepository(User);
  }

  findById(id: string) {
    return this.repository.findOne({ where: { id } });
  }

  findByPhone(phone: string) {
    return this.repository.findOne({ where: { phone } });
  }

  findByEmail(email: string) {
    return this.repository.findOne({ where: { email } });
  }

  async create(data: Partial<User>) {
    const user = this.repository.create(data);
    return this.repository.save(user);
  }

  findRiders() {
    return this.repository.find({ where: { role: 'rider' }, order: { name: 'ASC' } });
  }

  findAdmins() {
    return this.repository.find({ where: { role: 'admin' }, order: { name: 'ASC' } });
  }

  async listAll() {
    return this.repository.find({ order: { createdAt: 'DESC' } });
  }

  async updateStatus(id: string, status: User['status']) {
    await this.repository.update(id, { status });
    return this.findById(id);
  }

  async updateFcmToken(id: string, fcmToken: string | null) {
    await this.repository.update(id, { fcmToken });
    return this.findById(id);
  }
}

export const userRepository = new UserRepository();
