revoke select on table public.team_players from anon;
grant select (
  id, team_id, season_id, player_id, name, jersey_number, position,
  nationality, batting_hand, throwing_hand, profile, is_active,
  sort_order, created_at, updated_at
) on table public.team_players to anon;
