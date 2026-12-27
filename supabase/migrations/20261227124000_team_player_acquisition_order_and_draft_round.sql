alter table public.team_players
  add column if not exists draft_round integer;

alter table public.team_players
  drop constraint if exists team_players_acquisition_type_check;

alter table public.team_players
  add constraint team_players_acquisition_type_check
  check (acquisition_type is null or acquisition_type = any (array['pm','pre_sign','draft','receive','sign']::text[]));

alter table public.team_players
  add constraint team_players_draft_round_positive_check
  check (draft_round is null or draft_round >= 1);

drop function if exists public.create_team_player_with_new_identity(uuid,uuid,text,text,text,text,text,text,text,text,boolean,text);

create function public.create_team_player_with_new_identity(
  p_team_id uuid, p_season_id uuid, p_name text, p_nationality text, p_profile text,
  p_jersey_number text, p_position text, p_batting_hand text, p_throwing_hand text,
  p_notes text, p_is_active boolean, p_acquisition_type text, p_draft_round integer
)
returns uuid
language plpgsql
set search_path = ''
as $function$
declare
  v_league_id text;
  v_player_id uuid;
begin
  if nullif(btrim(p_name), '') is null then
    raise exception '選手名を入力してください。';
  end if;
  if p_acquisition_type not in ('pm','pre_sign','draft','receive','sign') then
    raise exception '加入方法を選択してください。';
  end if;
  if p_acquisition_type = 'draft' and coalesce(p_draft_round, 0) < 1 then
    raise exception 'Draftの場合は指名巡目を入力してください。';
  end if;
  select tm.league_id into v_league_id
  from public.teams tm
  join public.seasons s on s.id = p_season_id and s.league_id = tm.league_id
  where tm.id = p_team_id;
  if v_league_id is null or not public.can_manage_league(v_league_id) then
    raise exception 'このリーグの名簿を編集する権限がありません。';
  end if;
  insert into public.players (display_name, nationality, profile, is_active)
  values (btrim(p_name), nullif(btrim(p_nationality), ''), nullif(btrim(p_profile), ''), coalesce(p_is_active, true))
  returning id into v_player_id;
  insert into public.team_players (
    team_id, season_id, player_id, name, jersey_number, position, nationality,
    batting_hand, throwing_hand, profile, notes, is_active, acquisition_type, draft_round
  ) values (
    p_team_id, p_season_id, v_player_id, btrim(p_name),
    nullif(btrim(p_jersey_number), ''), nullif(btrim(p_position), ''),
    nullif(btrim(p_nationality), ''), nullif(btrim(p_batting_hand), ''),
    nullif(btrim(p_throwing_hand), ''), nullif(btrim(p_profile), ''),
    nullif(btrim(p_notes), ''), coalesce(p_is_active, true), p_acquisition_type,
    case when p_acquisition_type = 'draft' then p_draft_round else null end
  );
  return v_player_id;
end;
$function$;

revoke all on function public.create_team_player_with_new_identity(uuid,uuid,text,text,text,text,text,text,text,text,boolean,text,integer) from public;
grant execute on function public.create_team_player_with_new_identity(uuid,uuid,text,text,text,text,text,text,text,text,boolean,text,integer) to authenticated;


grant select (acquisition_type, draft_round) on table public.team_players to anon, authenticated;
