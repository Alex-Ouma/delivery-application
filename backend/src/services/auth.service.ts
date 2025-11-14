import dayjs from 'dayjs';
import { userRepository } from '../repositories/UserRepository.js';
import { hashPassword, verifyPassword } from '../utils/password.js';
import { signAccessToken, signRefreshToken, verifyRefreshToken } from '../utils/token.js';
import { AppError } from '../utils/AppError.js';
import { User } from '../data/entities/User.js';

type SafeUser = Omit<User, 'passwordHash'>;

interface LoginResult {
  user: SafeUser;
  accessToken: string;
  refreshToken: string;
}

class AuthService {
  async registerRider(payload: { name: string; phone: string; email?: string | null; password: string }) {
    const existing = await userRepository.findByPhone(payload.phone);
    if (existing) {
      throw new AppError('Phone number already registered', 409);
    }

    if (payload.email) {
      const emailExists = await userRepository.findByEmail(payload.email);
      if (emailExists) {
        throw new AppError('Email already registered', 409);
      }
    }

    const passwordHash = await hashPassword(payload.password);
    const user = await userRepository.create({
      name: payload.name,
      phone: payload.phone,
      email: payload.email ?? null,
      passwordHash,
      role: 'rider',
      status: 'active',
    });

    return this.sanitizeUser(user);
  }

  async login(payload: { username: string; password: string }): Promise<LoginResult> {
    const user = (await userRepository.findByPhone(payload.username)) ??
      (await userRepository.findByEmail(payload.username));

    if (!user) {
      throw new AppError('Invalid credentials', 401);
    }

    if (user.status !== 'active') {
      throw new AppError('Account is inactive', 403);
    }

    const passwordOk = await verifyPassword(payload.password, user.passwordHash);

    if (!passwordOk) {
      throw new AppError('Invalid credentials', 401);
    }

    const accessToken = signAccessToken(user.id, user.role);
    const refreshToken = signRefreshToken(user.id, user.role);

    return { user: this.sanitizeUser(user), accessToken, refreshToken };
  }

  async refresh(refreshToken: string): Promise<{ accessToken: string; refreshToken: string }> {
    try {
      const payload = verifyRefreshToken(refreshToken);
      const user = await userRepository.findById(payload.sub);

      if (!user) {
        throw new AppError('User not found', 404);
      }

      if (user.status !== 'active') {
        throw new AppError('Account is inactive', 403);
      }

      return {
        accessToken: signAccessToken(user.id, user.role),
        refreshToken: signRefreshToken(user.id, user.role),
      };
    } catch (error) {
      if (error instanceof AppError) {
        throw error;
      }

      throw new AppError('Invalid refresh token', 401);
    }
  }

  listUsers() {
    return userRepository.listAll().then((users) => users.map((user) => this.sanitizeUser(user)));
  }

  async deactivateUser(userId: string) {
    const user = await userRepository.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    if (user.role === 'admin') {
      throw new AppError('Cannot deactivate an admin account', 400);
    }

    const deactivated = await userRepository.updateStatus(userId, 'inactive');
    if (!deactivated) {
      throw new AppError('Failed to update user', 500);
    }
    return this.sanitizeUser(deactivated);
  }

  async recordFcmToken(userId: string, fcmToken: string | null) {
    const user = await userRepository.findById(userId);

    if (!user) {
      throw new AppError('User not found', 404);
    }

    const updated = await userRepository.updateFcmToken(userId, fcmToken);
    if (!updated) {
      throw new AppError('Failed to update token', 500);
    }
    return this.sanitizeUser(updated);
  }

  generatePasswordResetToken() {
    return `reset-${dayjs().valueOf()}`;
  }

  private sanitizeUser(user: User) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { passwordHash, ...safe } = user;
    return safe;
  }
}

export const authService = new AuthService();
