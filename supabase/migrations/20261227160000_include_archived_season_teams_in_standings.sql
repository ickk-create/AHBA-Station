do $$
declare
  view_sql text;
  old_join text := 'JOIN teams tm ON tm.league_id = s.league_id AND tm.is_active = true';
  new_join text := 'JOIN season_teams st ON st.season_id = s.id JOIN teams tm ON tm.id = st.team_id AND tm.league_id = s.league_id';
begin
  view_sql := pg_get_viewdef('public.ahba_event_standings'::regclass, true);
  if position(old_join in view_sql) = 0 then
    raise exception 'Expected league team join was not found in ahba_event_standings';
  end if;
  view_sql := replace(view_sql, old_join, new_join);
  execute 'create or replace view public.ahba_event_standings as ' || view_sql;
end
$$;