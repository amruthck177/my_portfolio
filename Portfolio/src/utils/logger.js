// src/utils/logger.js
'use strict';

/**
 * Lightweight structured logger.
 * Outputs JSON lines in production, pretty-prints in development.
 */

const isDev = process.env.NODE_ENV !== 'production';

const LEVELS = { debug: 0, info: 1, warn: 2, error: 3 };
const activeLevel = LEVELS[process.env.LOG_LEVEL] ?? (isDev ? LEVELS.debug : LEVELS.info);

function log(level, message, meta = {}) {
  if (LEVELS[level] < activeLevel) return;

  const entry = {
    ts: new Date().toISOString(),
    level,
    msg: message,
    ...meta
  };

  const line = isDev
    ? `[${entry.ts}] ${level.toUpperCase().padEnd(5)} ${message}${Object.keys(meta).length ? ' ' + JSON.stringify(meta) : ''}`
    : JSON.stringify(entry);

  if (level === 'error') {
    process.stderr.write(line + '\n');
  } else {
    process.stdout.write(line + '\n');
  }
}

module.exports = {
  debug: (msg, meta) => log('debug', msg, meta),
  info:  (msg, meta) => log('info',  msg, meta),
  warn:  (msg, meta) => log('warn',  msg, meta),
  error: (msg, meta) => log('error', msg, meta)
};
