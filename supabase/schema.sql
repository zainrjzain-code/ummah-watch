-- ============================================================================
-- UMMAH WATCH — Unified Production PostgreSQL Schema (Supabase Free)
-- Run once in Supabase Dashboard -> SQL Editor -> New Query -> Run
-- ============================================================================

-- 1. User Accounts & Alert Subscriptions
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
ALTER TABLE public.uw_users ADD COLUMN IF NOT EXISTS auth_provider TEXT NOT NULL DEFAULT 'email';
ALTER TABLE public.uw_users ADD COLUMN IF NOT EXISTS alert_pref TEXT NOT NULL DEFAULT 'all';
ALTER TABLE public.uw_users ADD COLUMN IF NOT EXISTS email_alerts_enabled BOOLEAN NOT NULL DEFAULT TRUE;
ALTER TABLE public.uw_users ENABLE ROW LEVEL SECURITY;

-- 2. Support & Contribute KYB Intake Submissions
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

-- 3. Cited Manual Country Condition Overrides (Requires Source URL + Source Date)
CREATE TABLE IF NOT EXISTS public.country_conditions (
  iso3 TEXT PRIMARY KEY,
  condition TEXT NOT NULL CHECK (condition IN ('CRITICAL', 'SEVERE', 'ELEVATED', 'STABLE')),
  reason TEXT DEFAULT '',
  source_url TEXT NOT NULL DEFAULT '',
  source_date TEXT NOT NULL DEFAULT '',
  source TEXT NOT NULL DEFAULT 'admin',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
ALTER TABLE public.country_conditions ADD COLUMN IF NOT EXISTS source_url TEXT NOT NULL DEFAULT '';
ALTER TABLE public.country_conditions ADD COLUMN IF NOT EXISTS source_date TEXT NOT NULL DEFAULT '';
ALTER TABLE public.country_conditions ENABLE ROW LEVEL SECURITY;

-- 4. Unified Normalized Data Records (Keyed by source_id:stable_id — Zero Duplicates)
CREATE TABLE IF NOT EXISTS public.data_records (
  record_key TEXT PRIMARY KEY,
  domain TEXT NOT NULL CHECK (domain IN ('news', 'worldbank', 'openalex', 'unhcr', 'manual_fact')),
  source_id TEXT NOT NULL,
  stable_id TEXT NOT NULL,
  source_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  publication_date TEXT DEFAULT '',
  last_fetched_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  content_hash TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  payload_json JSONB NOT NULL DEFAULT '{}'::jsonb
);
CREATE INDEX IF NOT EXISTS idx_dr_domain_active ON public.data_records (domain, is_active);
CREATE INDEX IF NOT EXISTS idx_dr_source ON public.data_records (source_id);
ALTER TABLE public.data_records ENABLE ROW LEVEL SECURITY;

-- 5. Sync Audit Log (Full History of Every Automated & Manual Sync Run)
CREATE TABLE IF NOT EXISTS public.sync_audit_log (
  id BIGSERIAL PRIMARY KEY,
  source_id TEXT NOT NULL,
  trigger_type TEXT NOT NULL DEFAULT 'auto',
  status TEXT NOT NULL CHECK (status IN ('ok', 'partial', 'failed')),
  fetched_count INTEGER NOT NULL DEFAULT 0,
  inserted_count INTEGER NOT NULL DEFAULT 0,
  updated_count INTEGER NOT NULL DEFAULT 0,
  removed_count INTEGER NOT NULL DEFAULT 0,
  emails_sent INTEGER NOT NULL DEFAULT 0,
  error_message TEXT DEFAULT '',
  started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  finished_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
CREATE INDEX IF NOT EXISTS idx_sync_log_src ON public.sync_audit_log (source_id, finished_at DESC);
ALTER TABLE public.sync_audit_log ENABLE ROW LEVEL SECURITY;

-- Grant server-side service_role permissions (strictly accessed via Vercel API)
GRANT USAGE ON SCHEMA public TO service_role;
GRANT ALL ON TABLE public.uw_users TO service_role;
GRANT ALL ON TABLE public.intake_submissions TO service_role;
GRANT ALL ON TABLE public.country_conditions TO service_role;
GRANT ALL ON TABLE public.data_records TO service_role;
GRANT ALL ON TABLE public.sync_audit_log TO service_role;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO service_role;
