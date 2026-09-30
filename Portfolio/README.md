# Amruth CK — Engineering Portfolio & Backend Service

> **AI/ML Student & Software Developer**  
> High-precision technical portfolio and production REST API service built with **Node.js**, **Express**, and **Modern Vanilla Web Technologies**.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture & Directory Structure](#architecture--directory-structure)
- [Tech Stack](#tech-stack)
- [Key Features](#key-features)
- [Quick Start](#quick-start)
- [API Reference](#api-reference)
  - [System & Discovery](#1-system--discovery)
  - [Profile & Credentials](#2-profile--credentials)
  - [Projects & Roadmap](#3-projects--roadmap)
  - [Amruth AI Assistant](#4-amruth-ai-assistant)
  - [Contact Dispatch](#5-contact-dispatch)
- [Environment Configuration](#environment-configuration)
- [Testing](#testing)
- [Deployment Guide](#deployment-guide)
- [Author & Links](#author--links)

---

## 🌟 Overview

This repository houses the full-stack engineering portfolio for **Amruth CK** (B.Tech AI & ML undergraduate at Yenepoya Institute of Technology, 7.74/10 CGPA). 

The platform combines:
1. **Frontend**: A lab-grade, high-contrast, technical dark-mode interface styled under the *Cognitive Architecture* design system (Tailwind CSS, Geist & JetBrains Mono typography, interactive project modals, and a floating intelligent AI assistant drawer).
2. **Backend**: A modular, secure, production-grade **Node.js & Express** REST API that serves the frontend, delivers verified portfolio data, processes contact inquiries, and powers the **Amruth AI** semantic reasoning engine with instant context matching and optional Google Gemini / OpenAI integration.

---

## 🏗 Architecture & Directory Structure

The project adheres to **Layered Architecture** principles, strictly decoupling controllers, services, middlewares, routes, and data models:

```
Portfolio/
├── public/                      # Static frontend assets served by backend
│   ├── index.html               # Main portfolio web entrypoint
│   ├── code.html                # Original design export
│   ├── DESIGN.md                # Design tokens & color system specs
│   └── screen.png               # Visual screen preview
├── src/
│   ├── config/
│   │   └── env.js               # Environment configuration and schema defaults
│   ├── controllers/
│   │   ├── aiController.js      # Amruth AI assistant chat controller
│   │   ├── contactController.js # Direct message processing & persistence
│   │   ├── healthController.js  # System health, uptime & memory diagnostics
│   │   ├── profileController.js # Bio, skills, education, certifications & resume
│   │   └── projectController.js # Selected repositories & roadmap queries
│   ├── data/
│   │   ├── knowledgeBase.js     # Vector & keyword knowledge tokens for AI
│   │   └── portfolioData.js     # Normalized database of credentials & projects
│   ├── middleware/
│   │   ├── errorHandler.js      # Centralized error handler and 404 responder
│   │   ├── logger.js            # Request logging with morgan
│   │   ├── rateLimiter.js       # IP rate limiting for API & chat protection
│   │   └── validator.js         # Input sanitation & schema validators
│   ├── routes/
│   │   ├── aiRoutes.js          # /api/ai endpoints
│   │   ├── contactRoutes.js     # /api/contact endpoints
│   │   ├── healthRoutes.js      # /api/health endpoint
│   │   ├── index.js             # Root API router aggregator
│   │   ├── profileRoutes.js     # /api/profile endpoints
│   │   └── projectRoutes.js     # /api/projects endpoints
│   ├── services/
│   │   ├── aiService.js         # Intent matching & optional Gemini synthesis
│   │   ├── contactService.js    # Message file persistence & dispatching
│   │   └── projectService.js    # Multi-attribute project search & filtering
│   ├── app.js                   # Express app setup, security headers & routing
│   └── server.js                # Server bootstrap & graceful shutdown hooks
├── tests/
│   └── api.test.js              # Automated integration test suite
├── .env.example                 # Template for environment settings
├── .env                         # Local runtime environment file
├── .gitignore                   # Ignored files (node_modules, logs, secrets)
├── package.json                 # Dependencies and npm scripts
└── README.md                    # Project documentation
```

---

## 🛠 Tech Stack

### Backend
- **Runtime**: Node.js (v18+)
- **Framework**: Express.js (v4.21+)
- **Security**: Helmet (CSP, XSS, Frameguard) & CORS
- **Rate Limiting**: express-rate-limit
- **Logging**: Morgan
- **Testing**: Native Node.js test runner with zero external test overhead

### Frontend
- **Structure**: Semantic HTML5
- **Styling**: Tailwind CSS CDN with custom tokens (*Cognitive Architecture*)
- **Typography**: Geist, Inter, JetBrains Mono (Google Fonts)
- **Icons**: Google Material Symbols Outlined
- **Interactions**: Vanilla JavaScript (Async/Await, WebSocket ready, Modals, Drawer)

---

## ⚡ Key Features

- **Amruth AI Assistant Engine**:
  - Context-aware intent classification across projects, skills, education, and learning tracks.
  - Generates rich HTML payloads directly compatible with the frontend chat stream.
  - Zero-latency local knowledge engine by default; supports plug-and-play **Google Gemini** or **OpenAI** API keys via `.env`.
- **Selected Project Repository API**:
  - Full details for all 5 verified projects: `AgentFlow AI`, `CampusRedressal`, `TradeDesk`, `SlotSync`, and `GroundTruth`.
  - Filterable by tech stack (e.g. `?tech=react`), category tags (`?tag=ai`), or text search (`?search=graph`).
- **Resilient Frontend-Backend Integration**:
  - The frontend connects to `/api/ai/chat` dynamically.
  - Automatically falls back to offline simulation if the server is stopped or opened as a static local file.
- **Enterprise Middleware**:
  - Strict Content Security Policy (CSP) allowing Google Fonts and Tailwind CDN.
  - Dual-tier rate limiting (100 req/15min for general API, 30-50 req/5min for chat & contact).
  - Graceful termination on `SIGINT` / `SIGTERM` signals.

---

## 🚀 Quick Start

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` (bundled with Node.js)

### 2. Installation
Clone the repository and install dependencies:
```bash
git clone https://github.com/amruthck177/Portfolio.git
cd Portfolio
npm install
```

### 3. Environment Setup
Copy the sample environment file:
```bash
cp .env.example .env
```
*(Default settings work out of the box on port `5000` without requiring external API keys).*

### 4. Run Development Server
```bash
npm run dev
```
*(Uses Node's built-in file watcher `--watch` for automatic reloads on changes).*

### 5. Run in Production
```bash
npm start
```
The server will start at:
- **Web App**: [http://localhost:5000](http://localhost:5000)
- **API Root**: [http://localhost:5000/api](http://localhost:5000/api)
- **Health Check**: [http://localhost:5000/api/health](http://localhost:5000/api/health)

---

## 📡 API Reference

All API routes are prefixed with `/api`.

### 1. System & Discovery

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api` | Root endpoint returning documentation and route registry. |
| `GET` | `/api/health` | Diagnostic status, uptime, node version, and memory usage. |

#### Example: `GET /api/health` Response
```json
{
  "status": "UP",
  "service": "amruth-ck-portfolio-api",
  "version": "1.0.0",
  "timestamp": "2026-09-30T17:24:32.181Z",
  "uptime": {
    "seconds": 42,
    "formatted": "0d 0h 0m 42s"
  },
  "environment": "development"
}
```

---

### 2. Profile & Credentials

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/profile` | Full profile: bio, headline, CGPA, graduation, social links. |
| `GET` | `/api/profile/skills` | Categorized skills: Programming, Web, Databases, Tools, Learning. |
| `GET` | `/api/profile/education` | Degree records, current institution (YIT), and grade percentages. |
| `GET` | `/api/profile/certifications` | Featured industry credentials (Bravynex, Tata, NxtWave, IIT Bombay). |
| `GET` | `/api/profile/achievements` | Competitions and hackathons (OpenLoop 2026). |
| `GET` | `/api/profile/milestones` | Yearly milestones and current learning trajectory. |
| `GET` | `/api/profile/resume` | Downloads `resume.pdf` or returns structured JSON CV. |

---

### 3. Projects & Roadmap

| Method | Endpoint | Query Parameters | Description |
|---|---|---|---|
| `GET` | `/api/projects` | `?featured=true`<br>`?tech=react`<br>`?tag=ai`<br>`?search=langgraph` | List all projects with multi-criteria filtering. |
| `GET` | `/api/projects/:id` | — | Single project detailed view (`agentflow`, `slotsync`, etc.). |
| `GET` | `/api/projects/roadmap` | — | Upcoming projects in queue (`PulseForge`, `Diabetic Retinopathy`). |
| `GET` | `/api/projects/stats` | — | Summary count of projects, skills, and certifications. |

#### Example: `GET /api/projects/agentflow` Response
```json
{
  "success": true,
  "data": {
    "id": "agentflow",
    "title": "AgentFlow AI",
    "tag": "Agentic AI · Full Stack",
    "status": "Completed",
    "version": "v1.0",
    "isFeatured": true,
    "summary": "A visual agentic workflow platform that converts natural-language instructions into executable workflows.",
    "techStack": [
      "JavaScript / TypeScript",
      "React",
      "Node.js",
      "LangChain / LangGraph",
      "MongoDB",
      "Redis",
      "Socket.IO"
    ],
    "githubUrl": "https://github.com/amruthck177/agentflow_ai"
  }
}
```

---

### 4. Amruth AI Assistant

The portfolio features an intelligent assistant backed by **Google Gemini** (`gemini-2.5-flash`) with deterministic fallback when an API key is not present. Responses are streamed via **Server-Sent Events (SSE)** and rendered as rich UI components (project cards, repository links, skill matrix, certification badges, and follow-up suggestion chips).

| Method | Endpoint | Protocol | Description |
|---|---|---|---|
| `POST` | `/api/chat` | SSE / JSON | Primary AI chat endpoint. Streams response tokens as SSE events (`event: chunk`, `event: done`), or returns structured JSON if requested without SSE. |
| `POST` | `/api/ai/chat` | JSON / SSE | Backward-compatible alias for `/api/chat`. Returns structured JSON + pre-rendered HTML. |
| `GET` | `/api/chat/suggestions` | JSON | Starter suggestion chips for the chat drawer. |
| `GET` | `/api/ai/suggestions` | JSON | Backward-compatible alias for suggestion chips. |

#### SSE Streaming Protocol (`POST /api/chat`)
Send headers:
```http
POST /api/chat HTTP/1.1
Content-Type: application/json
Accept: text/event-stream

{
  "message": "Explain AgentFlow AI",
  "history": [
    { "role": "user", "text": "Hi" },
    { "role": "model", "text": "Hi! I am Amruth's portfolio assistant." }
  ]
}
```

The server streams Server-Sent Events:
```http
event: chunk
data: {"text":"Here "}

event: chunk
data: {"text":"are the details..."}

event: done
data: {
  "provider": "gemini",
  "structured": {
    "type": "project_detail",
    "text": "Here are the details for AgentFlow AI:",
    "data": {
      "project": {
        "id": "agentflow",
        "title": "AgentFlow AI",
        "tag": "Agentic AI · Full Stack",
        "status": "Completed",
        "overview": "A visual agentic workflow platform...",
        "problem": "Building autonomous multi-agent pipelines...",
        "solution": "Engineered a visual node canvas...",
        "techStack": ["JavaScript / TypeScript", "React", "Node.js", "LangChain / LangGraph", "MongoDB", "Redis", "Socket.IO"],
        "github": "https://github.com/amruthck177/agentflow_ai"
      }
    },
    "followups": [
      "What technologies were used in AgentFlow AI?",
      "Give me the GitHub link for AgentFlow AI",
      "Show all projects"
    ]
  }
}
```

#### JSON Mode (`POST /api/chat`)
If called with `Accept: application/json`:
```json
{
  "success": true,
  "provider": "gemini",
  "structured": {
    "type": "project_detail",
    "text": "Here are the details for AgentFlow AI:",
    "data": { "project": { ... } },
    "followups": [ ... ]
  },
  "response": "Here are the details for AgentFlow AI:",
  "intent": "agentflow"
}
```

---

### 5. Contact Dispatch

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/contact` | Submits an inquiry. Validates email & message length, then records to storage. |
| `GET` | `/api/contact` | Retrieves received messages (admin view, optional limit). |

#### Request Body (`POST /api/contact`)
```json
{
  "name": "Alex Mercer",
  "email": "alex@example.com",
  "subject": "Collaboration Opportunity",
  "message": "Hi Amruth, I reviewed your SlotSync project and would like to talk about an optimization role."
}
```

---

## ⚙️ Environment Configuration

Set the following variables in `.env`:

| Variable | Default | Description |
|---|---|---|
| `PORT` | `5000` | Port for the Express server. |
| `NODE_ENV` | `development` | Environment mode (`development` or `production`). |
| `ALLOWED_ORIGINS` | `*` | Comma-delimited origins permitted by CORS. |
| `RATE_LIMIT_WINDOW_MS`| `900000` (15m) | Rate limiting evaluation window in ms. |
| `RATE_LIMIT_MAX_REQUESTS` | `100` | Max requests per IP in the general window. |
| `CHAT_RATE_LIMIT_MAX` | `50` | Max chat/contact requests per IP in 5m. |
| `OWNER_NAME` | `Amruth CK` | Portfolio owner display name. |
| `OWNER_EMAIL` | `amruthck123@gmail.com` | Destination inbox for contact dispatches. |
| `GEMINI_API_KEY` | *(empty)* | Optional Google Generative AI key for live LLM chat. |

---

## 🧪 Testing

The backend includes a comprehensive integration test suite verifying routing, health diagnostics, filtering, validation, and AI responses:

```bash
npm test
```

Sample test output:
```text
--- Starting API Integration Tests ---
Test server running on http://127.0.0.1:59947
  ✓ GET /api - Returns API documentation and endpoint registry
  ✓ GET /api/health - Returns healthy status & system metrics
  ✓ GET /api/profile - Returns Amruth CK profile details
  ✓ GET /api/profile/skills - Returns skill taxonomy
  ✓ GET /api/profile/education - Returns academic credentials
  ✓ GET /api/projects - Returns all 5 featured repositories
  ✓ GET /api/projects?tech=react - Filters projects by technology
  ✓ GET /api/projects/agentflow - Returns single project details
  ✓ GET /api/projects/invalid-id - Returns 404 for unknown project
  ✓ GET /api/projects/stats - Returns aggregated system statistics
  ✓ POST /api/contact - Validates and saves contact inquiry
  ✓ POST /api/contact - Rejects invalid email
  ✓ POST /api/ai/chat - Answers questions about AgentFlow AI with rich HTML
  ✓ POST /api/ai/chat - Handles project listing prompt
  ✓ GET /api/ai/suggestions - Returns starter query chips
  ✓ GET /api/unknown-route - Returns structured 404 JSON
---------------------------------------
Results: 16 passed, 0 failed
```

---

## 🚢 Deployment Guide

### Deploy to Render
1. Push this repository to your GitHub account (`amruthck177/Portfolio`).
2. Log into [Render Dashboard](https://dashboard.render.com/) and create a **New Web Service**.
3. Connect your repository.
4. Configure service settings:
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. In **Environment Variables**, add:
   - `NODE_ENV=production`
   - `PORT=5000`
   - `GEMINI_API_KEY=your_gemini_api_key_here` (optional, for live Gemini streaming)
   - `GEMINI_MODEL=gemini-2.5-flash`
6. Click **Deploy Web Service**. Render will serve both the frontend interface and the SSE streaming API on your assigned `.onrender.com` domain.

### Deploy to Vercel
1. Install Vercel CLI or import the repository in [vercel.com](https://vercel.com).
2. The included [`vercel.json`](file:///c:/Users/amrut/OneDrive/Desktop/Portfolio/vercel.json) routes `/api/*` to `src/app.js` as serverless functions and serves the static frontend assets from `public/`.
3. Add environment variables in Vercel project settings:
   - `GEMINI_API_KEY`: your Google Gemini API key
   - `GEMINI_MODEL`: `gemini-2.5-flash`
4. Run `vercel --prod` to deploy.

### Deploy with Docker
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

---

## 👤 Author & Links

- **Engineer**: Amruth CK
- **GitHub**: [@amruthck177](https://github.com/amruthck177)
- **LinkedIn**: [in/amruthck22](https://www.linkedin.com/in/amruthck22)
- **LeetCode**: [u/AMRUTHCK](https://leetcode.com/u/AMRUTHCK/)
- **Email**: [amruthck123@gmail.com](mailto:amruthck123@gmail.com)
- **Institution**: Yenepoya Institute of Technology (2024–2028)

---
*Built with precision and engineered for high-performance software systems.*
