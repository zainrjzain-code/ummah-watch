-- ============================================================================
-- UMMAH WATCH — Supabase PostgreSQL Production Schema (Run in SQL Editor)
-- ============================================================================

CREATE TABLE IF NOT EXISTS public.uw_users (
  id BIGSERIAL PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  password_hash TEXT NOT NULL,
  auth_provider TEXT NOT NULL DEFAULT 'email',
  alert_pref TEXT NOT NULL DEFAULT 'all' CHECK (alert_pref IN ('all', 'direct', 'indirect', 'off')),
  email_alerts_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Safe migration if uw_users already exists from earlier run
ALTER TABLE public.uw_users ADD COLUMN IF NOT EXISTS auth_provider TEXT NOT NULL DEFAULT 'email';
ALTER TABLE public.uw_users ADD COLUMN IF NOT EXISTS alert_pref TEXT NOT NULL DEFAULT 'all';
ALTER TABLE public.uw_users ADD COLUMN IF NOT EXISTS email_alerts_enabled BOOLEAN NOT NULL DEFAULT TRUE;

ALTER TABLE public.uw_users ENABLE ROW LEVEL SECURITY;
-- Zero public access to password hashes; accessed strictly server-side via Service Secret key.

CREATE TABLE IF NOT EXISTS public.intake_submissions (
  ref_id TEXT PRIMARY KEY,
  mode TEXT NOT NULL CHECK (mode IN ('contribute', 'request')),
  applicant_type TEXT NOT NULL,
  full_name TEXT NOT NULL,
  org_name TEXT DEFAULT '',
  email TEXT NOT NULL,
  dial_code TEXT NOT NULL,
  phone TEXT NOT NULL,
  country TEXT NOT NULL,
  city TEXT DEFAULT '',
  reg_number TEXT DEFAULT '',
  reg_authority TEXT DEFAULT '',
  category TEXT NOT NULL,
  urgency TEXT DEFAULT '',
  target_region TEXT DEFAULT '',
  amount_or_capacity TEXT DEFAULT '',
  beneficiaries TEXT DEFAULT '',
  website TEXT DEFAULT '',
  contact_pref TEXT DEFAULT 'email',
  description TEXT NOT NULL,
  documents_json JSONB NOT NULL DEFAULT '[]'::jsonb,
  attestation_accepted BOOLEAN NOT NULL DEFAULT TRUE,
  status TEXT NOT NULL DEFAULT 'PENDING_VERIFICATION'
    CHECK (status IN ('PENDING_VERIFICATION', 'VERIFIED', 'APPROVED', 'REJECTED')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_intake_created ON public.intake_submissions (created_at DESC);
ALTER TABLE public.intake_submissions ENABLE ROW LEVEL SECURITY;

CREATE TABLE IF NOT EXISTS public.country_conditions (
  iso3 TEXT PRIMARY KEY,
  condition TEXT NOT NULL CHECK (condition IN ('CRITICAL', 'SEVERE', 'ELEVATED', 'STABLE')),
  reason TEXT DEFAULT '',
  source TEXT NOT NULL DEFAULT 'admin',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public.country_conditions ENABLE ROW LEVEL SECURITY;

-- Grant service_role privileges for server-side Vercel API (sb_secret key)
GRANT USAGE ON SCHEMA public TO service_role;
GRANT ALL ON TABLE public.uw_users TO service_role;
GRANT ALL ON TABLE public.intake_submissions TO service_role;
GRANT ALL ON TABLE public.country_conditions TO service_role;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;
