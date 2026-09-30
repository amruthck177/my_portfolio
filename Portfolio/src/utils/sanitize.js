// src/utils/sanitize.js
'use strict';

/**
 * Input sanitization utilities.
 * Strips dangerous patterns before data reaches services or the AI prompt.
 */

const MAX_MESSAGE_LENGTH = 500;

/**
 * Sanitizes a chat message string.
 * - Trims whitespace
 * - Enforces max length
 * - Strips HTML/script tags
 * - Removes control characters
 * @param {string} raw
 * @returns {string}
 */
function sanitizeMessage(raw) {
  if (typeof raw !== 'string') return '';

  return raw
    .trim()
    .slice(0, MAX_MESSAGE_LENGTH)
    // Strip HTML tags
    .replace(/<[^>]*>/g, '')
    // Remove null bytes and other control chars (except newline/tab)
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    // Collapse multiple whitespace (but keep single newlines for multi-line input)
    .replace(/[ \t]{2,}/g, ' ')
    .trim();
}

/**
 * Sanitizes a name field (contact form etc.)
 * @param {string} raw
 * @returns {string}
 */
function sanitizeName(raw) {
  if (typeof raw !== 'string') return '';
  return raw.trim().slice(0, 100).replace(/[^a-zA-Z0-9 .,'-]/g, '').trim();
}

/**
 * Validates and normalises an email address.
 * @param {string} raw
 * @returns {{ valid: boolean, email: string }}
 */
function validateEmail(raw) {
  if (typeof raw !== 'string') return { valid: false, email: '' };
  const email = raw.trim().toLowerCase().slice(0, 254);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
  return { valid, email };
}

module.exports = { sanitizeMessage, sanitizeName, validateEmail, MAX_MESSAGE_LENGTH };
