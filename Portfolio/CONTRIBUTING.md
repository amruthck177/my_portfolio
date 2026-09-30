# Contributing to Amruth CK Portfolio

Thanks for your interest! This is a personal portfolio project, but bug reports, suggestions and improvements are very welcome.

---

## Getting Started

```bash
git clone https://github.com/amruthck177/my_portfolio.git
cd my_portfolio
npm install
cp .env.example .env   # fill in GEMINI_API_KEY
npm start
```

---

## Project Structure

```
Portfolio/
├── data/              # profile.json — the AI knowledge base
├── public/            # Static frontend (HTML, CSS, JS)
│   ├── assistant.js   # Amruth AI SSE chat client
│   ├── code.html      # Portfolio page with AI pill
│   └── index.html     # Landing redirect
├── src/
│   ├── app.js         # Express app factory
│   ├── server.js      # HTTP server + graceful shutdown
│   ├── config/        # Environment variable validation
│   ├── controllers/   # Route handlers
│   ├── middleware/     # Logger, rate limiter, error handler, validator
│   ├── routes/        # Express router definitions
│   ├── services/      # Business logic (Gemini, fallback, contact …)
│   └── utils/         # Shared utilities (cache, logger, sanitize …)
└── tests/             # Integration tests
```

---

## Commit Conventions

Follow [Conventional Commits](https://www.conventionalcommits.org/):

| Prefix | Use for |
|--------|---------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `chore` | Build / tooling / CI changes |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `test` | Adding or updating tests |
| `perf` | Performance improvement |

Example: `feat(chat): add TTL cache to avoid duplicate Gemini calls`

---

## Reporting Issues

Open a GitHub Issue with:
1. Steps to reproduce
2. Expected vs actual behaviour
3. Node.js version (`node -v`) and OS

---

## Code of Conduct

Be respectful. That's it.
