import app from './app.js';
import env from './config/env.js';
import { initDataSource } from './data/data-source.js';

async function bootstrap() {
  try {
    await initDataSource();
    const port = env.PORT;
    app.listen(port, () => {
      // eslint-disable-next-line no-console
      console.log(`Backend listening on port ${port}`);
    });
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error('Failed to start backend', error);
    process.exit(1);
  }
}

void bootstrap();
