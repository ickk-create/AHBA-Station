-- Additive public-facing league metadata.
-- Existing league columns and access policies remain unchanged.
ALTER TABLE public.leagues
  ADD COLUMN IF NOT EXISTS public_info jsonb NOT NULL DEFAULT '{}'::jsonb;

COMMENT ON COLUMN public.leagues.public_info IS
  'Public-facing league metadata: country, timezone, matchSchedule, owner, and discord invite details.';
