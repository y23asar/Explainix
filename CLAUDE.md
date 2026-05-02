# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Explainix is an AI-powered educational content generator. Users submit a topic and receive a structured script that will eventually be turned into short-form video content (reels, memes, visual explanations). The pipeline is: **Frontend → Backend API → AI Module → Voice Module → Video Module**.

## Repository Structure

```
Explainix-1/
├── backend/          # Node.js/Express API server (v2.0.0)
├── frontend/         # Next.js 16 app (mobile-first, max-width 430px)
├── contract.json     # Data contracts between all modules (source of truth for inter-module interfaces)
└── README.md
```

## Commands

### Backend (run from `backend/`)
```bash
npm install
node index.js        # Start server on http://localhost:5000
node test.js         # Manually test the AI script generator
```

### Frontend (run from `frontend/`)
```bash
npm install
npm run dev          # Start Next.js dev server
npm run build        # Production build
npm run lint         # ESLint check
```

No test framework is configured for either package yet.

## Backend Architecture

**Entry point:** `backend/index.js` — Express server with CORS and JSON middleware, mounts all routes under `/api`.

**API routes (v2.0.0):**
- `POST /api/generate` — legacy, kept for frontend compatibility, returns `{ success, script }`
- `POST /api/auth/register` — creates user + seeds progress row, returns `{ success, token, user }`
- `POST /api/auth/login` — validates credentials, returns `{ success, token, user }`
- `POST /api/content/generate` — protected, generates/caches script, links to user, returns `{ success, content }`
- `GET  /api/content/history` — protected, returns user's past generations
- `POST /api/quiz/submit` — protected, saves quiz attempt + triggers adaptive difficulty update
- `GET  /api/progress` — protected, returns user's running totals dashboard row
- `GET  /api/analytics/top-topics` — public, top 10 most-generated topics
- `GET  /api/analytics/my-stats` — protected, per-user analytics summary

**Module layout** (see `contract.json` for exact input/output shapes):

| Module | File | Status |
|--------|------|--------|
| AI (script generation) | `backend/ai/` | Implemented |
| Auth | `backend/controllers/authController.js` | Implemented |
| Content | `backend/controllers/contentController.js` | Implemented |
| Quiz | `backend/controllers/quizController.js` | Implemented |
| Progress | `backend/controllers/progressController.js` | Implemented |
| Analytics | `backend/controllers/analyticsController.js` | Implemented |
| Voice generation | `backend/voice/index.js` | Stub |
| Video generation | `backend/video/index.js` | Stub |

## Database Architecture (PostgreSQL)

**Connection:** `backend/db/index.js` — exports a `pg.Pool` connected via `process.env.DATABASE_URL`.

**Run schema once:**
```bash
psql -d explainix -f backend/db/schema.sql
```

### Tables

| Table | Purpose |
|-------|---------|
| `users` | Identity + onboarding profile + adaptive difficulty state |
| `content` | Shared script cache — one row per `(topic, format, difficulty_level)` combo |
| `user_content` | Join table: which user generated which content |
| `quiz_attempts` | One row per quiz submission with score + per-question `answers_json` |
| `user_progress` | One row per user — running totals for the progress dashboard |

**Key design decisions:**
- `content` has a unique index on `(LOWER(topic), format, difficulty_level)` — so "Black Holes" and "black holes" hit the same cache row
- `user_progress` stores running sums (`total_score_sum`, `total_questions_sum`) so average score is a single division on read, not an O(n) aggregation
- `quiz_attempts.score_percent` is stored on insert for the same reason (fast analytics AVG)
- `user_progress` row is seeded at registration by `authController` — it always exists, no need for upsert logic later

### Query files

| File | What it does |
|------|-------------|
| `backend/db/queries/userQueries.js` | `createUser`, `findUserByEmail` |
| `backend/db/queries/contentQueries.js` | `findCachedContent`, `createContent`, `incrementCacheHit`, `linkUserContent`, `getUserHistory` |
| `backend/db/queries/quizQueries.js` | `saveQuizAttempt`, `getRecentScores` (last 5 for adaptive difficulty) |
| `backend/db/queries/progressQueries.js` | `createProgressRow`, `getProgress`, `updateProgress` |
| `backend/db/queries/analyticsQueries.js` | `getTopTopics`, `getUserStats` |

## Auth & Middleware

**JWT auth:** `backend/middleware/auth.js` — reads `Authorization: Bearer <token>`, verifies with `process.env.JWT_SECRET`, attaches decoded payload to `req.user`.

**Adaptive difficulty (Feature 3):** After every quiz submission `quizController` calls `getRecentScores` (last 5 attempts), averages them, and updates `users.difficulty_level`:
- avg ≥ 80 → `advanced`
- avg ≥ 50 → `intermediate`
- else → `beginner`

**Content caching (Feature 2):** `contentController` checks `findCachedContent` before calling OpenAI. On a hit it increments `cache_hit_count` and skips the AI call entirely.

## AI Module Internals

- `ai/prompts.js` — builds the GPT-4o prompt, enforces the 4-scene structure (Hook → Explanation → Example → Conclusion)
- `ai/scriptGenerator.js` — calls OpenAI with `gpt-4o`, `response_format: json_object`, temperature 0.7
- `ai/index.js` — exports only `generateScript(topic, format)`

## Frontend Architecture

Next.js 16 App Router, TypeScript, Tailwind CSS, Framer Motion. Designed as a mobile app shell (max-width 430px).

**App routes:**
- `/` — root redirect
- `/login` — authentication
- `/onboarding` — profile setup (saves to `localStorage` under key `explainixProfile`)
- `/home` — main chat/dashboard UI
- `/settings` — user settings

**State management:** All state is client-side in `localStorage`:
- `explainixProfile` — user name, favoriteSubject, stream, role
- `explainixChatHistory` — array of `ChatSession` objects
- `explainixTheme` — `"light"` | `"dark"`

## Inter-Module Contract

`contract.json` at the repo root is the authoritative definition of data shapes passed between modules. Always check it before implementing a new module or changing an existing one.

## Environment Variables

Create `backend/.env` with:
```
OPENAI_API_KEY=your_key_here
PORT=5000
DATABASE_URL=postgresql://user:password@localhost:5432/explainix
JWT_SECRET=your_jwt_secret_here
```

## Backend Dependencies

```json
"bcryptjs": "^3.0.3"    // password hashing (12 rounds)
"cors": "^2.8.6"
"dotenv": "^16.4.5"
"express": "^5.2.1"
"jsonwebtoken": "^9.0.3" // 7d expiry
"openai": "^4.77.0"
"pg": "^8.20.0"          // PostgreSQL client (Pool)
```

## Git Branch Map

| Branch | What's on it |
|--------|-------------|
| `main` | Initial commit + README |
| `frontend-ui` | Full Next.js frontend |
| `backend-api` | AI module + generate route (v1) |
| `generator` | AI module polished |
| `db` | **Current** — full DB layer: schema, queries, controllers, routes, auth middleware |
