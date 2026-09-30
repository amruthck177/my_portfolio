const app = require('./app');
const config = require('./config/env');

const server = app.listen(config.port, () => {
  console.log(`
===========================================================
  🚀 Amruth CK Engineering Portfolio Backend
===========================================================
  - Environment : ${config.env}
  - Port        : ${config.port}
  - Web UI      : http://localhost:${config.port}
  - Health API  : http://localhost:${config.port}/api/health
  - API Root    : http://localhost:${config.port}/api
===========================================================
  `);
});

// Graceful shutdown handling
const gracefulShutdown = (signal) => {
  console.log(`\nReceived ${signal}. Shutting down gracefully...`);
  server.close(() => {
    console.log('HTTP server closed. Exiting process.');
    process.exit(0);
  });

  // Force shutdown if taking too long
  setTimeout(() => {
    console.error('Forceful shutdown after timeout.');
    process.exit(1);
  }, 10000);
};

process.on('SIGINT', () => gracefulShutdown('SIGINT'));
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));

process.on('unhandledRejection', (reason, promise) => {
  console.error('Unhandled Rejection at:', promise, 'reason:', reason);
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception thrown:', err);
  process.exit(1);
});
