import { createApp } from './app.js';
import { env } from './config/env.js';
import { closeDb } from './db/database.js';
import { logger } from './utils/logger.js';

const app = createApp();

const server = app.listen(env.port, () => {
  logger.info(`Smart ATS Server listening on http://localhost:${env.port}`);
});

function shutdown(signal) {
  logger.info(`Received ${signal}, closing server and SQLite database...`);
  server.close(() => {
    closeDb();
    process.exit(0);
  });
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
