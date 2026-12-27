drop policy if exists "Public can read active competition teams" on public.teams;
create policy "Public can read teams in published seasons"
on public.teams
for select
to anon, authenticated
using (
  is_active = true
  or exists (
    select 1
      from public.season_teams st
      join public.seasons s on s.id = st.season_id
     where st.team_id = teams.id
       and s.league_id = teams.league_id
       and s.is_published = true
  )
);

drop policy if exists "Public read participating teams for published seasons" on public.season_teams;
drop policy if exists "Authenticated read participating teams" on public.season_teams;
create policy "Public read memberships for published seasons"
on public.season_teams
for select
to anon, authenticated
using (
  exists (
    select 1
      from public.seasons s
     where s.id = season_teams.season_id
       and s.is_published = true
  )
);
