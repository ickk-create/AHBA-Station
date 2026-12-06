-- Make tournaments independent from leagues and give each tournament its own standings rules.
ALTER TABLE public.tournaments
  ALTER COLUMN owner_league_id DROP NOT NULL,
  ADD COLUMN IF NOT EXISTS discord_server_id text,
  ADD COLUMN IF NOT EXISTS discord_url text,
  ADD COLUMN IF NOT EXISTS ranking_method text NOT NULL DEFAULT 'win_pct',
  ADD COLUMN IF NOT EXISTS win_points integer NOT NULL DEFAULT 3,
  ADD COLUMN IF NOT EXISTS draw_points integer NOT NULL DEFAULT 1,
  ADD COLUMN IF NOT EXISTS loss_points integer NOT NULL DEFAULT 0,
  ADD COLUMN IF NOT EXISTS tie_breaker_order text[] NOT NULL DEFAULT ARRAY['head_to_head','run_diff','runs_for']::text[];

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='tournaments_ranking_method_check') THEN
    ALTER TABLE public.tournaments ADD CONSTRAINT tournaments_ranking_method_check CHECK (ranking_method IN ('win_pct','points'));
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='tournaments_win_points_check') THEN
    ALTER TABLE public.tournaments ADD CONSTRAINT tournaments_win_points_check CHECK (win_points BETWEEN 0 AND 99);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='tournaments_draw_points_check') THEN
    ALTER TABLE public.tournaments ADD CONSTRAINT tournaments_draw_points_check CHECK (draw_points BETWEEN 0 AND 99);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='tournaments_loss_points_check') THEN
    ALTER TABLE public.tournaments ADD CONSTRAINT tournaments_loss_points_check CHECK (loss_points BETWEEN 0 AND 99);
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname='tournaments_tie_breaker_order_check') THEN
    ALTER TABLE public.tournaments ADD CONSTRAINT tournaments_tie_breaker_order_check
      CHECK (cardinality(tie_breaker_order) BETWEEN 1 AND 3 AND tie_breaker_order <@ ARRAY['head_to_head','run_diff','runs_for']::text[]);
  END IF;
END $$;

UPDATE public.tournaments SET owner_league_id=NULL WHERE owner_league_id='international-friendly-2026';
UPDATE public.seasons SET is_published=false WHERE league_id='international-friendly-2026';

DROP POLICY IF EXISTS "Authenticated read published or managed tournaments" ON public.tournaments;
DROP POLICY IF EXISTS "League admins manage tournaments" ON public.tournaments;
CREATE POLICY "Authenticated can read tournaments" ON public.tournaments FOR SELECT TO authenticated USING (true);
CREATE POLICY "AHBA admins manage tournaments" ON public.tournaments FOR ALL TO authenticated
  USING (public.is_super_admin() OR public.is_ahba_admin())
  WITH CHECK (public.is_super_admin() OR public.is_ahba_admin());

DROP POLICY IF EXISTS "Authenticated read published games or managed leagues" ON public.games;
DROP POLICY IF EXISTS "League admins manage games" ON public.games;
CREATE POLICY "Authenticated can read published or managed games" ON public.games FOR SELECT TO authenticated USING (
  EXISTS (SELECT 1 FROM public.seasons s WHERE s.id=games.season_id AND s.is_published=true)
  OR EXISTS (SELECT 1 FROM public.tournaments t WHERE t.id=games.tournament_id AND t.is_published=true)
  OR public.can_manage_league(games.league_id)
  OR (games.tournament_id IS NOT NULL AND (
    public.is_super_admin() OR public.is_ahba_admin()
    OR EXISTS (SELECT 1 FROM public.teams tm WHERE tm.id IN (games.home_team_id,games.away_team_id) AND public.can_manage_league(tm.league_id))
  ))
);
CREATE POLICY "League admins manage league and tournament games" ON public.games FOR ALL TO authenticated
  USING (
    public.can_manage_league(games.league_id)
    OR (games.tournament_id IS NOT NULL AND (
      public.is_super_admin() OR public.is_ahba_admin()
      OR EXISTS (SELECT 1 FROM public.teams tm WHERE tm.id IN (games.home_team_id,games.away_team_id) AND public.can_manage_league(tm.league_id))
    ))
  )
  WITH CHECK (
    public.can_manage_league(games.league_id)
    OR (games.tournament_id IS NOT NULL AND (
      public.is_super_admin() OR public.is_ahba_admin()
      OR EXISTS (SELECT 1 FROM public.teams tm WHERE tm.id IN (games.home_team_id,games.away_team_id) AND public.can_manage_league(tm.league_id))
    ))
  );

CREATE INDEX IF NOT EXISTS games_tournament_standings_idx ON public.games(tournament_id,status) WHERE counts_for_standings=true;

CREATE VIEW public.ahba_event_standings WITH (security_invoker=true) AS
WITH league_base AS (
  SELECT s.id AS season_id,NULL::uuid AS tournament_id,'season:'||s.id::text AS event_key,'league'::text AS event_type,
    s.league_id,l.name AS league_name,s.name AS season_name,tm.id AS team_id,tm.name AS team_name,
    count(g.id)::integer AS played,
    count(g.id) FILTER (WHERE (g.home_team_id=tm.id AND g.home_score>g.away_score) OR (g.away_team_id=tm.id AND g.away_score>g.home_score))::integer AS wins,
    count(g.id) FILTER (WHERE (g.home_team_id=tm.id AND g.home_score<g.away_score) OR (g.away_team_id=tm.id AND g.away_score<g.home_score))::integer AS losses,
    count(g.id) FILTER (WHERE g.home_score=g.away_score)::integer AS draws,
    CASE WHEN count(g.id) FILTER (WHERE g.home_score<>g.away_score)>0
      THEN count(g.id) FILTER (WHERE (g.home_team_id=tm.id AND g.home_score>g.away_score) OR (g.away_team_id=tm.id AND g.away_score>g.home_score))::numeric / count(g.id) FILTER (WHERE g.home_score<>g.away_score)::numeric
      ELSE 0::numeric END AS win_pct,
    COALESCE(sum(CASE WHEN g.home_team_id=tm.id THEN g.home_score ELSE g.away_score END),0)::integer AS runs_for,
    COALESCE(sum(CASE WHEN g.home_team_id=tm.id THEN g.away_score ELSE g.home_score END),0)::integer AS runs_against,
    (COALESCE(sum(CASE WHEN g.home_team_id=tm.id THEN g.home_score ELSE g.away_score END),0)-COALESCE(sum(CASE WHEN g.home_team_id=tm.id THEN g.away_score ELSE g.home_score END),0))::integer AS run_diff,
    COALESCE(sum(CASE WHEN (g.home_team_id=tm.id AND g.home_score>g.away_score) OR (g.away_team_id=tm.id AND g.away_score>g.home_score) THEN l.win_points WHEN g.home_score=g.away_score THEN l.draw_points ELSE l.loss_points END),0)::integer AS points,
    l.ranking_method,l.tie_breaker_order
  FROM public.seasons s JOIN public.leagues l ON l.id=s.league_id
  JOIN public.teams tm ON tm.league_id=s.league_id AND tm.is_active=true
  LEFT JOIN public.games g ON g.season_id=s.id AND g.league_id=s.league_id AND g.counts_for_standings=true AND g.status='final'
    AND g.home_score IS NOT NULL AND g.away_score IS NOT NULL AND (g.home_team_id=tm.id OR g.away_team_id=tm.id)
  WHERE s.is_published=true
  GROUP BY s.id,s.league_id,l.name,s.name,tm.id,tm.name,l.ranking_method,l.tie_breaker_order,l.win_points,l.draw_points,l.loss_points
),
tournament_participants AS (
  SELECT tournament_id,home_team_id AS team_id FROM public.games WHERE tournament_id IS NOT NULL AND counts_for_standings=true
  UNION
  SELECT tournament_id,away_team_id AS team_id FROM public.games WHERE tournament_id IS NOT NULL AND counts_for_standings=true
),
tournament_base AS (
  SELECT NULL::uuid AS season_id,t.id AS tournament_id,'tournament:'||t.id::text AS event_key,'tournament'::text AS event_type,
    NULL::text AS league_id,'大会'::text AS league_name,t.name AS season_name,tm.id AS team_id,tm.name AS team_name,
    count(g.id)::integer AS played,
    count(g.id) FILTER (WHERE (g.home_team_id=tm.id AND g.home_score>g.away_score) OR (g.away_team_id=tm.id AND g.away_score>g.home_score))::integer AS wins,
    count(g.id) FILTER (WHERE (g.home_team_id=tm.id AND g.home_score<g.away_score) OR (g.away_team_id=tm.id AND g.away_score<g.home_score))::integer AS losses,
    count(g.id) FILTER (WHERE g.home_score=g.away_score)::integer AS draws,
    CASE WHEN count(g.id) FILTER (WHERE g.home_score<>g.away_score)>0
      THEN count(g.id) FILTER (WHERE (g.home_team_id=tm.id AND g.home_score>g.away_score) OR (g.away_team_id=tm.id AND g.away_score>g.home_score))::numeric / count(g.id) FILTER (WHERE g.home_score<>g.away_score)::numeric
      ELSE 0::numeric END AS win_pct,
    COALESCE(sum(CASE WHEN g.home_team_id=tm.id THEN g.home_score ELSE g.away_score END),0)::integer AS runs_for,
    COALESCE(sum(CASE WHEN g.home_team_id=tm.id THEN g.away_score ELSE g.home_score END),0)::integer AS runs_against,
    (COALESCE(sum(CASE WHEN g.home_team_id=tm.id THEN g.home_score ELSE g.away_score END),0)-COALESCE(sum(CASE WHEN g.home_team_id=tm.id THEN g.away_score ELSE g.home_score END),0))::integer AS run_diff,
    COALESCE(sum(CASE WHEN (g.home_team_id=tm.id AND g.home_score>g.away_score) OR (g.away_team_id=tm.id AND g.away_score>g.home_score) THEN t.win_points WHEN g.home_score=g.away_score THEN t.draw_points ELSE t.loss_points END),0)::integer AS points,
    t.ranking_method,t.tie_breaker_order
  FROM public.tournaments t JOIN tournament_participants tp ON tp.tournament_id=t.id
  JOIN public.teams tm ON tm.id=tp.team_id AND tm.is_active=true
  LEFT JOIN public.games g ON g.tournament_id=t.id AND g.counts_for_standings=true AND g.status='final'
    AND g.home_score IS NOT NULL AND g.away_score IS NOT NULL AND (g.home_team_id=tm.id OR g.away_team_id=tm.id)
  WHERE t.is_published=true
  GROUP BY t.id,t.name,tm.id,tm.name,t.ranking_method,t.tie_breaker_order,t.win_points,t.draw_points,t.loss_points
),
base AS (SELECT * FROM league_base UNION ALL SELECT * FROM tournament_base)
SELECT b.season_id,b.league_id,b.league_name,b.season_name,b.team_id,b.team_name,b.played,b.wins,b.losses,b.draws,b.win_pct,b.runs_for,b.runs_against,b.run_diff,b.points,b.ranking_method,b.tie_breaker_order,
  COALESCE(h2h.records,'{}'::jsonb) AS head_to_head_records,b.event_key,b.season_name AS event_name,b.event_type,b.tournament_id
FROM base b
LEFT JOIN LATERAL (
  SELECT jsonb_object_agg(m.opponent_id::text,jsonb_build_object('wins',m.wins,'losses',m.losses,'draws',m.draws)) AS records
  FROM (
    SELECT x.opponent_id,count(*) FILTER (WHERE x.team_score>x.opponent_score)::integer AS wins,count(*) FILTER (WHERE x.team_score<x.opponent_score)::integer AS losses,count(*) FILTER (WHERE x.team_score=x.opponent_score)::integer AS draws
    FROM (
      SELECT g.home_team_id AS team_id,g.away_team_id AS opponent_id,g.home_score AS team_score,g.away_score AS opponent_score FROM public.games g
      WHERE g.counts_for_standings=true AND g.status='final' AND g.home_score IS NOT NULL AND g.away_score IS NOT NULL
        AND ((b.event_type='league' AND g.season_id=b.season_id AND g.league_id=b.league_id) OR (b.event_type='tournament' AND g.tournament_id=b.tournament_id))
      UNION ALL
      SELECT g.away_team_id,g.home_team_id,g.away_score,g.home_score FROM public.games g
      WHERE g.counts_for_standings=true AND g.status='final' AND g.home_score IS NOT NULL AND g.away_score IS NOT NULL
        AND ((b.event_type='league' AND g.season_id=b.season_id AND g.league_id=b.league_id) OR (b.event_type='tournament' AND g.tournament_id=b.tournament_id))
    ) x WHERE x.team_id=b.team_id GROUP BY x.opponent_id
  ) m
) h2h ON true;

GRANT SELECT ON public.ahba_event_standings TO anon,authenticated;
