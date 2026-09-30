const rateLimit = require('express-rate-limit');
const config = require('../config/env');

// Standard API rate limiter
const apiLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many requests from this IP, please try again after 15 minutes.'
  }
});

// Stricter limiter for AI Assistant & Contact message submissions
const chatAndContactLimiter = rateLimit({
  windowMs: 5 * 60 * 1000, // 5 minutes
  max: config.rateLimit.chatMax,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many messages submitted in a short period. Please wait a moment.'
  }
});

module.exports = {
  apiLimiter,
  chatAndContactLimiter
};
