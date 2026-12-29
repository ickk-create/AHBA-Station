-- Break the season_teams <-> teams RLS policy cycle without weakening league ownership checks.
CREATE OR REPLACE FUNCTION ahba_private.team_belongs_to_league(
  target_team_id uuid,
  target_league_id text
)
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.teams t
    WHERE t.id = target_team_id
      AND t.league_id = target_league_id
  );
$function$;

REVOKE ALL ON FUNCTION ahba_private.team_belongs_to_league(uuid, text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION ahba_private.team_belongs_to_league(uuid, text) TO authenticated;

DO $$
DECLARE
  p record;
BEGIN
  FOR p IN
    SELECT policyname
    FROM pg_policies
    WHERE schemaname = 'public'
      AND tablename = 'season_teams'
  LOOP
    EXECUTE format('DROP POLICY %I ON public.season_teams', p.policyname);
  END LOOP;
END;
$$;

CREATE POLICY "Public read memberships for published seasons"
ON public.season_teams
FOR SELECT
TO anon, authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.seasons s
    WHERE s.id = season_teams.season_id
      AND s.is_published = true
  )
);

CREATE POLICY "League admins insert season teams"
ON public.season_teams
FOR INSERT
TO authenticated
WITH CHECK (
  EXISTS (
    SELECT 1
    FROM public.seasons s
    WHERE s.id = season_teams.season_id
      AND public.can_manage_league(s.league_id)
      AND ahba_private.team_belongs_to_league(season_teams.team_id, s.league_id)
  )
);

CREATE POLICY "League admins update season teams"
ON public.season_teams
FOR UPDATE
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.seasons s
    WHERE s.id = season_teams.season_id
      AND public.can_manage_league(s.league_id)
      AND ahba_private.team_belongs_to_league(season_teams.team_id, s.league_id)
  )
)
WITH CHECK (
  EXISTS (
    SELECT 1
    FROM public.seasons s
    WHERE s.id = season_teams.season_id
      AND public.can_manage_league(s.league_id)
      AND ahba_private.team_belongs_to_league(season_teams.team_id, s.league_id)
  )
);

CREATE POLICY "League admins delete season teams"
ON public.season_teams
FOR DELETE
TO authenticated
USING (
  EXISTS (
    SELECT 1
    FROM public.seasons s
    WHERE s.id = season_teams.season_id
      AND public.can_manage_league(s.league_id)
      AND ahba_private.team_belongs_to_league(season_teams.team_id, s.league_id)
  )
);
