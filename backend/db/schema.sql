-- ============================================================
-- EXPLAINIX DATABASE SCHEMA
-- Run once: psql -d explainix -f db/schema.sql
-- ============================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- users
-- Central identity table. Auth credentials + full onboarding
-- profile + adaptive difficulty state (Feature 3).
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id               UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  email            TEXT         NOT NULL UNIQUE,
  password_hash    TEXT         NOT NULL,

  first_name       TEXT         NOT NULL,
  middle_name      TEXT,
  last_name        TEXT         NOT NULL,
  display_name     TEXT         NOT NULL,

  country_region   TEXT,
  dob_month        SMALLINT,
  dob_day          SMALLINT,
  dob_year         SMALLINT,
  role             TEXT         NOT NULL DEFAULT 'Student',
  phone            TEXT,
  favorite_subject TEXT,
  stage            TEXT,
  stream           TEXT,
  degree           TEXT,
  age_bucket       TEXT,
  age_primary1     TEXT,
  age_primary2     TEXT,
  age_follow1      TEXT,
  age_follow2      TEXT,

  -- Adaptive difficulty (Feature 3): updated after every quiz submission
  difficulty_level TEXT         NOT NULL DEFAULT 'intermediate',

  preferred_format TEXT         NOT NULL DEFAULT 'video',

  created_at       TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  last_active_at   TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Email is the login key — must be fast
CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);


-- ============================================================
-- content
-- Shared script cache (Feature 2). One row per unique
-- (topic, format, difficulty_level) combination. Multiple users
-- hitting the same combination reuse this row instead of calling
-- OpenAI again; cache_hit_count tracks reuse.
-- ============================================================
CREATE TABLE IF NOT EXISTS content (
  id               UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  topic            TEXT         NOT NULL,
  format           TEXT         NOT NULL,
  script_json      JSONB        NOT NULL,

  -- Part of the cache key: "black holes" at "advanced" != "simplified"
  difficulty_level TEXT         NOT NULL DEFAULT 'intermediate',

  cache_hit_count  INTEGER      NOT NULL DEFAULT 0,
  status           TEXT         NOT NULL DEFAULT 'active',

  created_at       TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at       TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Cache lookup key. LOWER(topic) normalises "Black Holes" == "black holes"
CREATE UNIQUE INDEX IF NOT EXISTS idx_content_cache_key
  ON content (LOWER(topic), format, difficulty_level);

CREATE INDEX IF NOT EXISTS idx_content_format ON content (format);


-- ============================================================
-- user_content
-- Join table: which user generated which content, and when.
-- Many-to-many: many users can hit the same cached content row.
-- ============================================================
CREATE TABLE IF NOT EXISTS user_content (
  id           UUID        PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id      UUID        NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content_id   UUID        NOT NULL REFERENCES content(id) ON DELETE CASCADE,
  generated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_user_content_user_id   ON user_content (user_id);
CREATE INDEX IF NOT EXISTS idx_user_content_content_id ON user_content (content_id);


-- ============================================================
-- quiz_attempts
-- One row per quiz submission. score_percent stored on insert so
-- analytics AVG() queries skip per-row recomputation at read time.
-- ============================================================
CREATE TABLE IF NOT EXISTS quiz_attempts (
  id               UUID         PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id          UUID         NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content_id       UUID         NOT NULL REFERENCES content(id) ON DELETE CASCADE,

  score            INTEGER      NOT NULL,
  total_questions  INTEGER      NOT NULL,
  score_percent    NUMERIC(5,2) NOT NULL,

  -- Per-question breakdown: [{ question, chosen, correct, is_correct }]
  answers_json     JSONB,

  -- Difficulty at time of attempt (for trend analysis per difficulty tier)
  difficulty_level TEXT         NOT NULL DEFAULT 'intermediate',

  attempted_at     TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_quiz_attempts_user_id ON quiz_attempts (user_id);

-- Composite index for the "last N attempts" adaptive difficulty query
CREATE INDEX IF NOT EXISTS idx_quiz_user_time
  ON quiz_attempts (user_id, attempted_at DESC);


-- ============================================================
-- user_progress
-- One row per user — running totals for the progress dashboard.
-- Running sums (total_score_sum, total_questions_sum) mean the
-- average is a single division on read, not an O(n) aggregation.
-- ============================================================
CREATE TABLE IF NOT EXISTS user_progress (
  user_id               UUID         PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,

  topics_explored       INTEGER      NOT NULL DEFAULT 0,
  total_quizzes_taken   INTEGER      NOT NULL DEFAULT 0,
  total_score_sum       INTEGER      NOT NULL DEFAULT 0,
  total_questions_sum   INTEGER      NOT NULL DEFAULT 0,
  average_score_percent NUMERIC(5,2) NOT NULL DEFAULT 0.00,

  last_active_at        TIMESTAMPTZ  NOT NULL DEFAULT NOW(),
  updated_at            TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);
