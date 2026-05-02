-- ============================================================
-- TALENTIA — Supabase Schema
-- Run this entire file in the Supabase SQL Editor
-- ============================================================

-- ── 1. COMPANIES ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.companies (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        TEXT NOT NULL,
  email       TEXT NOT NULL UNIQUE,
  status      TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── 2. PROFILES (links auth.users to companies) ──────────────
CREATE TABLE IF NOT EXISTS public.profiles (
  id          UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  company_id  UUID REFERENCES public.companies(id) ON DELETE SET NULL,
  role        TEXT NOT NULL DEFAULT 'client' CHECK (role IN ('admin', 'client')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Auto-create profile on signup (optional safety net)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.profiles (id, role)
  VALUES (NEW.id, 'client')
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ── 3. JOB POSTINGS ──────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.job_postings (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id       UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  title            TEXT NOT NULL,
  description      TEXT NOT NULL,
  required_skills  TEXT NOT NULL,
  experience_level TEXT NOT NULL DEFAULT 'Intermédiaire',
  location         TEXT,
  notes            TEXT,
  status           TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'closed')),
  created_at       TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── 4. CANDIDATES ─────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.candidates (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  company_id           UUID NOT NULL REFERENCES public.companies(id) ON DELETE CASCADE,
  job_id               UUID NOT NULL REFERENCES public.job_postings(id) ON DELETE CASCADE,
  cv_filename          TEXT NOT NULL,
  cv_storage_path      TEXT NOT NULL,
  candidate_name       TEXT NOT NULL DEFAULT 'Inconnu',
  relevant             BOOLEAN NOT NULL DEFAULT FALSE,
  match_score          INTEGER NOT NULL DEFAULT 0 CHECK (match_score >= 0 AND match_score <= 100),
  key_matching_skills  TEXT[] DEFAULT '{}',
  missing_skills       TEXT[] DEFAULT '{}',
  experience_summary   TEXT,
  recommendation       TEXT,
  stage                TEXT NOT NULL DEFAULT 'shortlisted'
                         CHECK (stage IN ('shortlisted', 'interview_scheduled', 'rejected', 'hired')),
  created_at           TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ── 5. DEMO REQUESTS ─────────────────────────────────────────
CREATE TABLE IF NOT EXISTS public.demo_requests (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name     TEXT NOT NULL,
  company_name  TEXT NOT NULL,
  email         TEXT NOT NULL,
  whatsapp      TEXT NOT NULL,
  handled       BOOLEAN NOT NULL DEFAULT FALSE,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

-- Enable RLS on all tables
ALTER TABLE public.companies      ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.job_postings   ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.candidates     ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.demo_requests  ENABLE ROW LEVEL SECURITY;

-- Helper function: get current user's company_id
CREATE OR REPLACE FUNCTION public.my_company_id()
RETURNS UUID AS $$
  SELECT company_id FROM public.profiles WHERE id = auth.uid()
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- Helper function: check if current user is admin
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS BOOLEAN AS $$
  SELECT EXISTS (
    SELECT 1 FROM public.profiles WHERE id = auth.uid() AND role = 'admin'
  )
$$ LANGUAGE SQL SECURITY DEFINER STABLE;

-- ── COMPANIES policies ────────────────────────────────────────
CREATE POLICY "clients_see_own_company" ON public.companies
  FOR SELECT USING (id = my_company_id() OR is_admin());

CREATE POLICY "admin_all_companies" ON public.companies
  FOR ALL USING (is_admin());

-- ── PROFILES policies ─────────────────────────────────────────
CREATE POLICY "users_see_own_profile" ON public.profiles
  FOR SELECT USING (id = auth.uid() OR is_admin());

CREATE POLICY "users_update_own_profile" ON public.profiles
  FOR UPDATE USING (id = auth.uid());

CREATE POLICY "admin_all_profiles" ON public.profiles
  FOR ALL USING (is_admin());

CREATE POLICY "service_insert_profiles" ON public.profiles
  FOR INSERT WITH CHECK (TRUE);

-- ── JOB POSTINGS policies ─────────────────────────────────────
CREATE POLICY "clients_own_jobs" ON public.job_postings
  FOR ALL USING (company_id = my_company_id() OR is_admin());

-- ── CANDIDATES policies ───────────────────────────────────────
CREATE POLICY "clients_own_candidates" ON public.candidates
  FOR ALL USING (company_id = my_company_id() OR is_admin());

-- ── DEMO REQUESTS policies ────────────────────────────────────
CREATE POLICY "anyone_insert_demo" ON public.demo_requests
  FOR INSERT WITH CHECK (TRUE);

CREATE POLICY "admin_see_all_demos" ON public.demo_requests
  FOR SELECT USING (is_admin());

CREATE POLICY "admin_update_demos" ON public.demo_requests
  FOR UPDATE USING (is_admin());

-- ============================================================
-- STORAGE BUCKET
-- ============================================================
-- Run this in the SQL editor as well:
INSERT INTO storage.buckets (id, name, public)
VALUES ('cvs', 'cvs', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policy: clients can upload/read only under their company_id folder
CREATE POLICY "client_upload_cvs" ON storage.objects
  FOR INSERT WITH CHECK (
    bucket_id = 'cvs' AND
    (storage.foldername(name))[1] = my_company_id()::text
  );

CREATE POLICY "client_read_own_cvs" ON storage.objects
  FOR SELECT USING (
    bucket_id = 'cvs' AND
    (storage.foldername(name))[1] = my_company_id()::text
  );

CREATE POLICY "admin_all_cvs" ON storage.objects
  FOR ALL USING (bucket_id = 'cvs' AND is_admin());

-- ============================================================
-- INDEXES (performance)
-- ============================================================
CREATE INDEX IF NOT EXISTS idx_job_postings_company ON public.job_postings(company_id);
CREATE INDEX IF NOT EXISTS idx_candidates_job ON public.candidates(job_id);
CREATE INDEX IF NOT EXISTS idx_candidates_company ON public.candidates(company_id);
CREATE INDEX IF NOT EXISTS idx_candidates_stage ON public.candidates(stage);
CREATE INDEX IF NOT EXISTS idx_profiles_company ON public.profiles(company_id);
