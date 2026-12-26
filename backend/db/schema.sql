CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role VARCHAR(10) NOT NULL DEFAULT 'user' CHECK (role IN ('user','admin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE TABLE IF NOT EXISTS period_logs (
  id SERIAL PRIMARY KEY,
  start_date DATE NOT NULL,
  end_date DATE,
  flow VARCHAR(20),
  symptoms TEXT,
  notes TEXT
);
ALTER TABLE period_logs ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id) ON DELETE CASCADE;

-- Older databases may hold logs with no owner or a repeated start date.
-- Remove them (keeping the newest) so the constraints below can be added.
DELETE FROM period_logs WHERE user_id IS NULL;
DELETE FROM period_logs older USING period_logs newer
  WHERE older.user_id = newer.user_id AND older.start_date = newer.start_date AND older.id < newer.id;
ALTER TABLE period_logs ALTER COLUMN user_id SET NOT NULL;
CREATE UNIQUE INDEX IF NOT EXISTS period_logs_user_start ON period_logs (user_id, start_date);

CREATE TABLE IF NOT EXISTS symptoms (
  id SERIAL PRIMARY KEY,
  name_en VARCHAR(60) NOT NULL UNIQUE,
  name_ne VARCHAR(60) NOT NULL,
  category VARCHAR(10) NOT NULL CHECK (category IN ('symptom', 'mood')),
  active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS symptom_logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  symptom_id INTEGER NOT NULL REFERENCES symptoms(id),
  log_date DATE NOT NULL,
  severity SMALLINT NOT NULL CHECK (severity BETWEEN 1 AND 3),
  UNIQUE (user_id, symptom_id, log_date)
);
