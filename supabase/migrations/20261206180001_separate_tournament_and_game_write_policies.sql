-- Keep tournament/game SELECT policies separate from write policies to avoid broad permissive SELECT rules.
DROP POLICY IF EXISTS "AHBA admins manage tournaments" ON public.tournaments;
CREATE POLICY "AHBA admins insert tournaments" ON public.tournaments FOR INSERT TO authenticated
  WITH CHECK (public.is_super_admin() OR public.is_ahba_admin());
CREATE POLICY "AHBA admins update tournaments" ON public.tournaments FOR UPDATE TO authenticated
  USING (public.is_super_admin() OR public.is_ahba_admin())
  WITH CHECK (public.is_super_admin() OR public.is_ahba_admin());
CREATE POLICY "AHBA admins delete tournaments" ON public.tournaments FOR DELETE TO authenticated
  USING (public.is_super_admin() OR public.is_ahba_admin());

DROP POLICY IF EXISTS "League admins manage league and tournament games" ON public.games;
CREATE POLICY "Admins insert league and tournament games" ON public.games FOR INSERT TO authenticated
  WITH CHECK (
    public.can_manage_league(games.league_id)
    OR (games.tournament_id IS NOT NULL AND (
      public.is_super_admin() OR public.is_ahba_admin()
      OR EXISTS (SELECT 1 FROM public.teams tm
        WHERE tm.id IN (games.home_team_id,games.away_team_id)
          AND public.can_manage_league(tm.league_id))
    ))
  );
CREATE POLICY "Admins update league and tournament games" ON public.games FOR UPDATE TO authenticated
  USING (
    public.can_manage_league(games.league_id)
    OR (games.tournament_id IS NOT NULL AND (
      public.is_super_admin() OR public.is_ahba_admin()
      OR EXISTS (SELECT 1 FROM public.teams tm
        WHERE tm.id IN (games.home_team_id,games.away_team_id)
          AND public.can_manage_league(tm.league_id))
    ))
  )
  WITH CHECK (
    public.can_manage_league(games.league_id)
    OR (games.tournament_id IS NOT NULL AND (
      public.is_super_admin() OR public.is_ahba_admin()
      OR EXISTS (SELECT 1 FROM public.teams tm
        WHERE tm.id IN (games.home_team_id,games.away_team_id)
          AND public.can_manage_league(tm.league_id))
    ))
  );
CREATE POLICY "Admins delete league and tournament games" ON public.games FOR DELETE TO authenticated
  USING (
    public.can_manage_league(games.league_id)
    OR (games.tournament_id IS NOT NULL AND (
      public.is_super_admin() OR public.is_ahba_admin()
      OR EXISTS (SELECT 1 FROM public.teams tm
        WHERE tm.id IN (games.home_team_id,games.away_team_id)
          AND public.can_manage_league(tm.league_id))
    ))
  );
