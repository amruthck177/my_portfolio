// src/utils/index.js
'use strict';

/**
 * Barrel export for all utility modules.
 * Usage: const { logger, responseCache, sanitizeMessage } = require('../utils');
 */

const logger          = require('./logger');
const responseBuilder = require('./responseBuilder');
const { sanitizeMessage, sanitizeName, validateEmail, MAX_MESSAGE_LENGTH } = require('./sanitize');
const { TTLCache, responseCache } = require('./cache');

module.exports = {
  logger,
  responseBuilder,
  sanitizeMessage,
  sanitizeName,
  validateEmail,
  MAX_MESSAGE_LENGTH,
  TTLCache,
  responseCache
};
