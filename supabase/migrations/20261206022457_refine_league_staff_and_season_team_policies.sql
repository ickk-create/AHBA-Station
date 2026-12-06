drop policy if exists "Public read participating teams for published seasons" on public.season_teams;
drop policy if exists "League admins read season teams" on public.season_teams;
drop policy if exists "League admins manage season teams" on public.season_teams;

create policy "Public read participating teams for published seasons"
on public.season_teams for select to anon
using (
  exists (
    select 1 from public.seasons s
    join public.teams t on t.id = season_teams.team_id
    where s.id = season_teams.season_id
      and s.league_id = t.league_id
      and s.is_published = true
      and t.is_active = true
  )
);

create policy "Authenticated read participating teams"
on public.season_teams for select to authenticated
using (
  exists (
    select 1 from public.seasons s
    join public.teams t on t.id = season_teams.team_id
    where s.id = season_teams.season_id
      and s.league_id = t.league_id
      and ((s.is_published = true and t.is_active = true) or can_manage_league(s.league_id))
  )
);

create policy "League admins insert season teams"
on public.season_teams for insert to authenticated
with check (
  exists (
    select 1 from public.seasons s
    join public.teams t on t.id = season_teams.team_id
    where s.id = season_teams.season_id
      and s.league_id = t.league_id
      and can_manage_league(s.league_id)
  )
);

create policy "League admins update season teams"
on public.season_teams for update to authenticated
using (
  exists (
    select 1 from public.seasons s
    join public.teams t on t.id = season_teams.team_id
    where s.id = season_teams.season_id
      and s.league_id = t.league_id
      and can_manage_league(s.league_id)
  )
)
with check (
  exists (
    select 1 from public.seasons s
    join public.teams t on t.id = season_teams.team_id
    where s.id = season_teams.season_id
      and s.league_id = t.league_id
      and can_manage_league(s.league_id)
  )
);

create policy "League admins delete season teams"
on public.season_teams for delete to authenticated
using (
  exists (
    select 1 from public.seasons s
    join public.teams t on t.id = season_teams.team_id
    where s.id = season_teams.season_id
      and s.league_id = t.league_id
      and can_manage_league(s.league_id)
  )
);

drop policy if exists "Public read league staff" on public.league_staff;
drop policy if exists "League admins read league staff" on public.league_staff;
drop policy if exists "League admins manage league staff" on public.league_staff;

create policy "Public read league staff"
on public.league_staff for select to anon
using (
  exists (
    select 1 from public.leagues l
    where l.id = league_staff.league_id
      and l.is_published = true
  )
  and (
    league_staff.season_id is null
    or exists (
      select 1 from public.seasons s
      where s.id = league_staff.season_id
        and s.league_id = league_staff.league_id
        and s.is_published = true
    )
  )
);

create policy "Authenticated read league staff"
on public.league_staff for select to authenticated
using (
  can_manage_league(league_id)
  or (
    exists (
      select 1 from public.leagues l
      where l.id = league_staff.league_id
        and l.is_published = true
    )
    and (
      league_staff.season_id is null
      or exists (
        select 1 from public.seasons s
        where s.id = league_staff.season_id
          and s.league_id = league_staff.league_id
          and s.is_published = true
      )
    )
  )
);

create policy "League admins insert league staff"
on public.league_staff for insert to authenticated
with check (can_manage_league(league_id));

create policy "League admins update league staff"
on public.league_staff for update to authenticated
using (can_manage_league(league_id))
with check (can_manage_league(league_id));

create policy "League admins delete league staff"
on public.league_staff for delete to authenticated
using (can_manage_league(league_id));
