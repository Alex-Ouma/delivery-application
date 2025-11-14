import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import routes from './routes/index.js';
import { AppError } from './utils/AppError.js';
import env from './config/env.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('combined'));

app.use('/api', routes);

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use((_req, res) => {
  res.status(404).json({ message: 'Not found' });
});

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const payload: Record<string, unknown> = {
    message: err.message || 'Internal server error',
  };

  if (err instanceof AppError && err.details) {
    payload.details = err.details;
  }

  if (env.NODE_ENV !== 'production') {
    payload.stack = err.stack;
  }

  // eslint-disable-next-line no-console
  console.error(err);
  res.status(statusCode).json(payload);
});

export default app;
