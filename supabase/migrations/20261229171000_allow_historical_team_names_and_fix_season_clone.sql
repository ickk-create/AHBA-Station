-- A team is a season-specific record. Historical teams may share a name,
-- but only one active team with a given name may exist in a league.
alter table public.teams
  drop constraint if exists teams_league_id_name_key;

create unique index if not exists teams_active_league_id_name_key
  on public.teams (league_id, name)
  where is_active = true;

-- When a new season is created, copy the previous archived season's teams
-- into new team records and reactivate those new records. The old archived
-- records remain inactive and retain their historical membership.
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

  if target_start_date is not null and target_end_date is not null
     and target_start_date > target_end_date then
    raise exception 'Start date must be on or before end date';
  end if;

  if target_end_date is not null and target_end_date < current_date then
    target_is_archived := true;
    target_is_current := false;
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
         and exists (select 1 from public.season_teams st where st.season_id = s.id)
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
          insert into public.teams (league_id, name, short_name, is_active, overview, discord_url)
          select league_id, name, short_name, true, overview, discord_url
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

  if coalesce(target_is_archived, false) then
    update public.teams t
       set is_active = false
      from public.season_teams st
     where st.season_id = saved_season_id
       and st.team_id = t.id
       and t.league_id = target_league_id;
  end if;

  return saved_season_id;
end;
$function$;
