alter table public.team_players
  add column if not exists notes text;

alter table public.teams
  add column if not exists overview text,
  add column if not exists discord_url text;

create table if not exists public.season_teams (
  id uuid primary key default gen_random_uuid(),
  season_id uuid not null references public.seasons(id) on delete cascade,
  team_id uuid not null references public.teams(id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (season_id, team_id)
);

insert into public.season_teams (season_id, team_id)
select distinct season_id, team_id
from (
  select season_id, team_id from public.team_players
  union
  select season_id, team_id from public.team_staff
) existing_memberships
on conflict (season_id, team_id) do nothing;

create table if not exists public.league_staff (
  id uuid primary key default gen_random_uuid(),
  league_id text not null references public.leagues(id) on delete cascade,
  season_id uuid references public.seasons(id) on delete set null,
  name text not null,
  role_title text,
  assignment text,
  profile text,
  is_active boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists season_teams_season_idx on public.season_teams(season_id);
create index if not exists season_teams_team_idx on public.season_teams(team_id);
create index if not exists league_staff_league_season_idx on public.league_staff(league_id, season_id, sort_order);

alter table public.season_teams enable row level security;
alter table public.league_staff enable row level security;

drop policy if exists "Public read participating teams for published seasons" on public.season_teams;
create policy "Public read participating teams for published seasons"
on public.season_teams for select to anon, authenticated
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

drop policy if exists "League admins read season teams" on public.season_teams;
create policy "League admins read season teams"
on public.season_teams for select to authenticated
using (
  exists (
    select 1 from public.seasons s
    join public.teams t on t.id = season_teams.team_id
    where s.id = season_teams.season_id
      and s.league_id = t.league_id
      and can_manage_league(s.league_id)
  )
);

drop policy if exists "League admins manage season teams" on public.season_teams;
create policy "League admins manage season teams"
on public.season_teams for all to authenticated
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

drop policy if exists "Public read league staff" on public.league_staff;
create policy "Public read league staff"
on public.league_staff for select to anon, authenticated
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

drop policy if exists "League admins read league staff" on public.league_staff;
create policy "League admins read league staff"
on public.league_staff for select to authenticated
using (can_manage_league(league_id));

drop policy if exists "League admins manage league staff" on public.league_staff;
create policy "League admins manage league staff"
on public.league_staff for all to authenticated
using (can_manage_league(league_id))
with check (can_manage_league(league_id));

grant select on public.season_teams to anon, authenticated;
grant select, insert, update, delete on public.season_teams to authenticated;
grant select on public.league_staff to anon, authenticated;
grant select, insert, update, delete on public.league_staff to authenticated;
