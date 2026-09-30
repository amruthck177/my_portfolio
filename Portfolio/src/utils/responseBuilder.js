// src/utils/responseBuilder.js
'use strict';

/**
 * Centralised response builder for consistent API response shapes.
 * Keeps controllers lean and DRY.
 */

function success(data = {}, meta = {}) {
  return {
    success: true,
    timestamp: new Date().toISOString(),
    ...meta,
    ...data
  };
}

function error(message, code = 500, details = null) {
  const payload = {
    success: false,
    timestamp: new Date().toISOString(),
    error: {
      message,
      code
    }
  };
  if (details) payload.error.details = details;
  return payload;
}

function paginate(items, page = 1, limit = 10) {
  const total = items.length;
  const start = (page - 1) * limit;
  const end = start + limit;
  const sliced = items.slice(start, end);
  return {
    items: sliced,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNext: end < total,
      hasPrev: page > 1
    }
  };
}

module.exports = { success, error, paginate };
