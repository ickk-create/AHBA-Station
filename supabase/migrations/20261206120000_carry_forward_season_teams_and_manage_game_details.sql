-- Store editable game-detail content in the same records used by the public site.
alter table public.games
  add column if not exists detail jsonb;

grant select (detail) on public.games to anon, authenticated;
grant insert (detail) on public.games to authenticated;
grant update (detail) on public.games to authenticated;

-- Move the two previously hard-coded public international fixtures into Admin-managed records.
-- This keeps the existing homepage fixtures visible while making them editable.
insert into public.leagues (id, name, short_name, region, description, is_published, public_info)
values (
  'international-friendly-2026',
  'International Friendly',
  'INT-F',
  'International',
  'AHBA international friendly fixtures.',
  true,
  '{"country":"International","timezone":"Asia/Tokyo","description":{"ja":"AHBA国際親善試合","en":"AHBA International Friendly","ko":"AHBA 국제 친선 경기","zh":"AHBA國際友誼賽"}}'::jsonb
)
on conflict (id) do nothing;

insert into public.seasons (id, league_id, name, start_date, end_date, is_current, is_published, is_archived)
values (
  'e1a9a18e-3e0c-4e8d-9d81-0f47c6b10001',
  'international-friendly-2026',
  'International Friendly 2026',
  '2027-03-30',
  '2027-03-31',
  false,
  true,
  false
)
on conflict (id) do nothing;

insert into public.teams (id, league_id, name, short_name, is_active, overview)
values
  ('e1a9a18e-3e0c-4e8d-9d81-0f47c6b10002','international-friendly-2026','AHBA','AHBA',true,'AHBA representative team'),
  ('e1a9a18e-3e0c-4e8d-9d81-0f47c6b10003','international-friendly-2026','BTBL','BTBL',true,'BTBL representative team')
on conflict (id) do nothing;

insert into public.season_teams (season_id, team_id)
values
  ('e1a9a18e-3e0c-4e8d-9d81-0f47c6b10001','e1a9a18e-3e0c-4e8d-9d81-0f47c6b10002'),
  ('e1a9a18e-3e0c-4e8d-9d81-0f47c6b10001','e1a9a18e-3e0c-4e8d-9d81-0f47c6b10003')
on conflict do nothing;

insert into public.games (
  id, league_id, season_id, home_team_id, away_team_id, scheduled_at,
  status, home_score, away_score, counts_for_standings, detail
)
values
(
  'e1a9a18e-3e0c-4e8d-9d81-0f47c6b10004',
  'international-friendly-2026',
  'e1a9a18e-3e0c-4e8d-9d81-0f47c6b10001',
  'e1a9a18e-3e0c-4e8d-9d81-0f47c6b10002',
  'e1a9a18e-3e0c-4e8d-9d81-0f47c6b10003',
  '2027-03-30 12:00:00+00',
  'scheduled', null, null, false,
  '{
    "probableStarters":{"home":{"player":"PLAYER_A","hand":"RHP"},"away":{"player":"PLAYER_B","hand":"LHP"}},
    "innings":{"home":[],"away":[]},
    "pitching":{"win":null,"loss":null,"save":null,"holds":[]},
    "homeRuns":[],
    "lineups":{
      "home":{"dh":true,"starters":[
        {"player":"NARUSE","position":"2B"},{"player":"HATTORI","position":"SS"},{"player":"HIRYU","position":"LF"},
        {"player":"OHKA","position":"CF"},{"player":"KAKUMA","position":"RF"},{"player":"GODA","position":"C"},
        {"player":"NAGUMO","position":"DH"},{"player":"ITAYA","position":"1B"},{"player":"MURASE","position":"3B"},
        {"player":"KATSUKI","position":"P"}],
        "bench":[{"player":"KAMIYA"},{"player":"TAKAMIYA"},{"player":"JINGUJI"},{"player":"K.HATTORI"},
        {"player":"NISHIMAKI"},{"player":"SHIMABARA"},{"player":"HINASE"},{"player":"RAMOS"},{"player":"OHTSUKI"},
        {"player":"INADA"},{"player":"TSUNODA"},{"player":"TABEI"},{"player":"KOSEMURA"},{"player":"ISHIMORI"},
        {"player":"MARINO"},{"player":"KIRYU"},{"player":"AMADA"}]},
      "away":{"dh":false,"starters":[{"player":"Player F","position":"CF"},{"player":"Player G","position":"SS"}],"bench":[]}
    },
    "notes":{"ja":"AHBA公式掲載の国際親善試合。","ko":"AHBA 공식 국제 친선 경기.","en":"An AHBA officially published international friendly.","zh":"AHBA官方發佈的國際友誼賽。"}
  }'::jsonb
),
(
  'e1a9a18e-3e0c-4e8d-9d81-0f47c6b10005',
  'international-friendly-2026',
  'e1a9a18e-3e0c-4e8d-9d81-0f47c6b10001',
  'e1a9a18e-3e0c-4e8d-9d81-0f47c6b10002',
  'e1a9a18e-3e0c-4e8d-9d81-0f47c6b10003',
  '2027-03-31 12:00:00+00',
  'scheduled', null, null, false,
  '{
    "probableStarters":null,
    "innings":{"home":[],"away":[]},
    "pitching":{"win":null,"loss":null,"save":null,"holds":[]},
    "homeRuns":[],
    "lineups":{
      "home":{"dh":true,"starters":[
        {"player":"NARUSE","position":"2B"},{"player":"HATTORI","position":"SS"},{"player":"HIRYU","position":"LF"},
        {"player":"OHKA","position":"CF"},{"player":"KAKUMA","position":"RF"},{"player":"GODA","position":"C"},
        {"player":"NAGUMO","position":"DH"},{"player":"ITAYA","position":"1B"},{"player":"MURASE","position":"3B"},
        {"player":"KATSUKI","position":"P"}],
        "bench":[{"player":"KAMIYA"},{"player":"TAKAMIYA"},{"player":"JINGUJI"},{"player":"K.HATTORI"},
        {"player":"NISHIMAKI"},{"player":"SHIMABARA"},{"player":"HINASE"},{"player":"RAMOS"},{"player":"OHTSUKI"},
        {"player":"INADA"},{"player":"TSUNODA"},{"player":"TABEI"},{"player":"KOSEMURA"},{"player":"ISHIMORI"},
        {"player":"MARINO"},{"player":"KIRYU"},{"player":"AMADA"}]},
      "away":{"dh":false,"starters":[{"player":"Player F","position":"CF"},{"player":"Player G","position":"SS"}],"bench":[]}
    },
    "notes":{"ja":"AHBA公式掲載の国際親善試合。","ko":"AHBA 공식 국제 친선 경기.","en":"An AHBA officially published international friendly.","zh":"AHBA官方發佈的國際友誼賽。"}
  }'::jsonb
)
on conflict (id) do nothing;


-- League staff are league-wide roles, not season-specific assignments.
update public.league_staff
   set season_id = null
 where season_id is not null;

-- Creating a new season after an archived season automatically carries forward
-- its teams and season-specific rosters. Every copied team gets a fresh ID so
-- historical team records remain independent and unchanged.
create or replace function public.save_league_season(
  target_season_id uuid,
  target_league_id text,
  target_name text,
  target_start_date date,
  target_end_date date,
  target_is_current boolean,
  target_is_published boolean,
  target_is_archived boolean default false
)
returns uuid
language plpgsql
set search_path to ''
as $function$
declare
  saved_season_id uuid;
  source_season_id uuid;
  source_membership record;
  new_team_id uuid;
begin
  if auth.uid() is null then
    raise exception 'Authentication required';
  end if;

  if target_league_id is null or not public.can_manage_league(target_league_id) then
    raise exception 'You do not have permission to manage this league';
  end if;

  if target_name is null or length(btrim(target_name)) = 0 then
    raise exception 'Season name is required';
  end if;

  if target_start_date is not null
     and target_end_date is not null
     and target_start_date > target_end_date then
    raise exception 'Start date must be on or before end date';
  end if;

  if coalesce(target_is_archived, false) and coalesce(target_is_current, false) then
    raise exception 'An archived season cannot be current';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(target_league_id, 0));

  if coalesce(target_is_current, false) then
    update public.seasons
       set is_current = false
     where league_id = target_league_id
       and (target_season_id is null or id <> target_season_id)
       and is_current = true;
  end if;

  if target_season_id is null then
    insert into public.seasons (
      league_id, name, start_date, end_date, is_current, is_published, is_archived
    ) values (
      target_league_id, btrim(target_name), target_start_date, target_end_date,
      coalesce(target_is_current, false), coalesce(target_is_published, false),
      coalesce(target_is_archived, false)
    )
    returning id into saved_season_id;

    if not coalesce(target_is_archived, false) then
      select s.id
        into source_season_id
        from public.seasons s
       where s.league_id = target_league_id
         and s.is_archived = true
         and exists (
           select 1
             from public.season_teams st
            where st.season_id = s.id
         )
       order by s.end_date desc nulls last, s.created_at desc
       limit 1;

      if source_season_id is not null then
        for source_membership in
          select st.team_id
            from public.season_teams st
            join public.teams t on t.id = st.team_id
           where st.season_id = source_season_id
             and t.league_id = target_league_id
           order by t.name
        loop
          insert into public.teams (
            league_id, name, short_name, is_active, overview, discord_url
          )
          select league_id, name, short_name, is_active, overview, discord_url
            from public.teams
           where id = source_membership.team_id
          returning id into new_team_id;

          insert into public.season_teams (season_id, team_id)
          values (saved_season_id, new_team_id);

          insert into public.team_players (
            team_id, season_id, player_id, name, jersey_number, position,
            nationality, batting_hand, throwing_hand, profile, notes,
            is_active, sort_order
          )
          select
            new_team_id, saved_season_id, player_id, name, jersey_number, position,
            nationality, batting_hand, throwing_hand, profile, notes,
            is_active, sort_order
            from public.team_players
           where team_id = source_membership.team_id
             and season_id = source_season_id;

          insert into public.team_staff (
            team_id, season_id, name, role_title, assignment, profile,
            is_active, sort_order
          )
          select
            new_team_id, saved_season_id, name, role_title, assignment, profile,
            is_active, sort_order
            from public.team_staff
           where team_id = source_membership.team_id
             and season_id = source_season_id;
        end loop;
      end if;
    end if;
  else
    update public.seasons
       set name = btrim(target_name),
           start_date = target_start_date,
           end_date = target_end_date,
           is_current = coalesce(target_is_current, false),
           is_published = coalesce(target_is_published, false),
           is_archived = coalesce(target_is_archived, false)
     where id = target_season_id
       and league_id = target_league_id
    returning id into saved_season_id;

    if saved_season_id is null then
      raise exception 'Season not found in the selected league';
    end if;
  end if;

  return saved_season_id;
end;
$function$;
