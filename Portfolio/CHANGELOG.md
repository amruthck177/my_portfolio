# Changelog

All notable changes to **Amruth CK Portfolio** are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [Unreleased]

### Added
- `src/utils/cache.js` — In-memory TTL response cache (60 s, max 200 entries) to avoid duplicate Gemini API calls for identical queries.
- `src/utils/sanitize.js` — Input sanitization helpers: `sanitizeMessage`, `sanitizeName`, `validateEmail`.
- `src/utils/responseBuilder.js` — Centralised API response shaper (`success`, `error`, `paginate`).
- `src/utils/logger.js` — Structured JSON logger with `debug/info/warn/error` levels and dev/prod output modes.

### Changed
- `src/services/geminiService.js` — Now sanitizes user input before sending to Gemini; caches single-turn responses for 60 s.

---

## [1.1.0] — 2026-09-30

### Added
- Full SSE streaming implementation for `/api/chat` (Server-Sent Events).
- `src/controllers/chatController.js` with Gemini intent mapping and HTML generation.
- `src/services/fallbackService.js` — Deterministic keyword-based fallback engine.
- `public/assistant.js` — Frontend SSE client with session state, ARIA, and focus trap.
- `vercel.json` — Serverless deployment configuration.
- `tests/test_queries.js` — 11-query integration test suite.

### Changed
- `src/services/geminiService.js` — Switched active model to `gemini-3.5-flash`.
- `public/index.html` — Externalised assistant logic to `assistant.js`.

---

## [1.0.0] — 2026-09-29

### Added
- Initial Express backend with routes for profile, projects, AI, contact, and health.
- `data/profile.json` RAG knowledge base.
- `public/code.html` with Amruth AI floating pill button UI.
- `README.md` with setup and deploy guide.
- `.env.example` placeholder.
