const os = require('os');
const config = require('../config/env');

class HealthController {
  static getHealth(req, res) {
    const uptimeSeconds = process.uptime();

    res.status(200).json({
      status: 'UP',
      service: 'amruth-ck-portfolio-api',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
      uptime: {
        seconds: Math.floor(uptimeSeconds),
        formatted: formatUptime(uptimeSeconds)
      },
      environment: config.env,
      system: {
        platform: os.platform(),
        nodeVersion: process.version,
        memoryUsage: process.memoryUsage()
      }
    });
  }
}

function formatUptime(seconds) {
  const d = Math.floor(seconds / (3600 * 24));
  const h = Math.floor((seconds % (3600 * 24)) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = Math.floor(seconds % 60);
  return `${d}d ${h}h ${m}m ${s}s`;
}

module.exports = HealthController;
