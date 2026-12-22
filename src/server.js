import http from 'node:http';
import { createApp } from './app.js';
import { connectDatabase, disconnectDatabase } from './config/database.js';
import { env } from './config/env.js';

/**
 * Start the HTTP server and connect to MongoDB Atlas.
 * @returns {Promise<void>}
 */
const startServer = async () => {
  await connectDatabase();

  const app = createApp();
  const server = http.createServer(app);

  // Future Socket.IO integration can attach directly to `server` here

  server.listen(env.PORT, () => {
    console.log(`🚀 Kapibara Backend running on http://localhost:${env.PORT}`);
    console.log(`📚 Swagger UI: http://localhost:${env.PORT}/api-docs`);
    console.log(`📄 OpenAPI JSON: http://localhost:${env.PORT}/openapi.json`);
  });

  /**
   * Gracefully shut down the server and close database connections.
   * @param {string} signal
   * @returns {Promise<void>}
   */
  const shutdown = async (signal) => {
    console.log(`\n🛑 Received ${signal}. Shutting down gracefully...`);
    server.close(async () => {
      await disconnectDatabase();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => void shutdown('SIGINT'));
  process.on('SIGTERM', () => void shutdown('SIGTERM'));
};

void startServer();
