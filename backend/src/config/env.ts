import dotenv from 'dotenv';
import { z } from 'zod';

const result = dotenv.config();

if (result.error && process.env.NODE_ENV !== 'test') {
  throw result.error;
}

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().default(4000),
  DATABASE_URL: z.string().min(1, 'DATABASE_URL is required'),
  JWT_SECRET: z.string().min(1, 'JWT_SECRET is required'),
  JWT_EXPIRES_IN: z.string().default('1d'),
  REFRESH_TOKEN_SECRET: z.string().min(1, 'REFRESH_TOKEN_SECRET is required'),
  REFRESH_TOKEN_EXPIRES_IN: z.string().default('7d'),
  GOOGLE_MAPS_API_KEY: z.string().optional(),
  FCM_SERVICE_ACCOUNT_PATH: z.string().optional(),
});

type Env = z.infer<typeof envSchema>;

const env: Env = envSchema.parse(process.env);

export default env;
