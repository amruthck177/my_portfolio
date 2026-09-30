// src/utils/cache.js
'use strict';

/**
 * In-memory TTL cache for Gemini responses.
 * Prevents duplicate API calls for identical questions (same minute).
 * Entries expire after `ttlMs` milliseconds (default: 60 s).
 */

class TTLCache {
  constructor(ttlMs = 60_000, maxSize = 200) {
    this._store = new Map();
    this._ttlMs = ttlMs;
    this._maxSize = maxSize;
  }

  /** Derive a normalized cache key from a message string */
  static key(message) {
    return message.trim().toLowerCase().replace(/\s+/g, ' ');
  }

  get(rawMessage) {
    const k = TTLCache.key(rawMessage);
    const entry = this._store.get(k);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this._store.delete(k);
      return null;
    }
    return entry.value;
  }

  set(rawMessage, value) {
    if (this._store.size >= this._maxSize) {
      // Evict the oldest entry
      const firstKey = this._store.keys().next().value;
      this._store.delete(firstKey);
    }
    const k = TTLCache.key(rawMessage);
    this._store.set(k, { value, expiresAt: Date.now() + this._ttlMs });
  }

  /** Remove all expired entries */
  prune() {
    const now = Date.now();
    for (const [k, entry] of this._store) {
      if (now > entry.expiresAt) this._store.delete(k);
    }
  }

  get size() { return this._store.size; }

  clear() { this._store.clear(); }
}

// Singleton: 60 s TTL, max 200 cached responses
const responseCache = new TTLCache(60_000, 200);

// Prune expired entries every 2 minutes
setInterval(() => responseCache.prune(), 2 * 60 * 1000).unref();

module.exports = { TTLCache, responseCache };
