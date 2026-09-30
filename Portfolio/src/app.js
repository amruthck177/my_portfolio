const express = require('express');
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const config = require('./config/env');
const requestLogger = require('./middleware/logger');
const { apiLimiter } = require('./middleware/rateLimiter');
const { notFoundHandler, errorHandler } = require('./middleware/errorHandler');
const apiRoutes = require('./routes');

const app = express();

// Trust proxy for rate limiting behind reverse proxies (Nginx/Render/Railway/Vercel)
app.set('trust proxy', 1);

// Security Headers (configured to allow Google Fonts, Tailwind CDN, and SVG data)
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'", "https://cdn.tailwindcss.com"],
        styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
        fontSrc: ["'self'", "https://fonts.gstatic.com", "data:"],
        imgSrc: ["'self'", "data:", "https:"],
        connectSrc: ["'self'", "https://generativelanguage.googleapis.com"]
      }
    },
    crossOriginEmbedderPolicy: false
  })
);

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || config.cors.allowedOrigins === '*' || config.cors.allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin blocked by CORS policy'));
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS']
  })
);

// Body parsers
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Request logging
app.use(requestLogger);

// Static file serving for Frontend (serves public directory and root workspace)
const publicDir = path.resolve(__dirname, '../public');
const rootDir = path.resolve(__dirname, '..');

app.use(express.static(publicDir));
app.use(express.static(rootDir, {
  index: false // Prevent root index from shadowing explicit route
}));

// Apply general rate limiting to API routes
app.use('/api', apiLimiter, apiRoutes);

// Root route serves portfolio frontend
app.get('/', (req, res) => {
  const indexInPublic = path.join(publicDir, 'index.html');
  const indexInRoot = path.join(rootDir, 'index.html');

  if (require('fs').existsSync(indexInPublic)) {
    return res.sendFile(indexInPublic);
  }
  return res.sendFile(indexInRoot);
});

// 404 handler for unmatched API routes
app.use('/api/*', notFoundHandler);

// Single Page Application fallback for any non-API routes
app.get('*', (req, res) => {
  const indexInRoot = path.join(rootDir, 'index.html');
  res.sendFile(indexInRoot);
});

// Centralized error handler
app.use(errorHandler);

module.exports = app;
