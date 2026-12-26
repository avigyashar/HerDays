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

-- Nothing here deletes rows. If old data breaks a rule, the rule is skipped with a warning.
DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM period_logs WHERE user_id IS NULL) THEN
    RAISE WARNING 'period_logs has rows with no owner. They were kept, so user_id stays optional.';
  ELSE
    ALTER TABLE period_logs ALTER COLUMN user_id SET NOT NULL;
  END IF;
  IF EXISTS (SELECT 1 FROM period_logs GROUP BY user_id, start_date HAVING COUNT(*) > 1) THEN
    RAISE WARNING 'period_logs has repeated start dates. They were kept, so the unique rule was skipped.';
  ELSE
    CREATE UNIQUE INDEX IF NOT EXISTS period_logs_user_start ON period_logs (user_id, start_date);
  END IF;
END $$;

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

CREATE TABLE IF NOT EXISTS observances (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  ad_date DATE,
  description VARCHAR(1000),
  image_path TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS observance_follows (
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  observance_id INTEGER NOT NULL REFERENCES observances(id) ON DELETE CASCADE,
  PRIMARY KEY (user_id, observance_id)
);

CREATE TABLE IF NOT EXISTS articles (
  id SERIAL PRIMARY KEY,
  title VARCHAR(150) NOT NULL,
  body TEXT NOT NULL,
  source_url VARCHAR(500),
  image_path TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE users ADD COLUMN IF NOT EXISTS avatar_path TEXT;
