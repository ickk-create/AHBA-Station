-- Treat tournament fixtures independently from league seasons.
create table if not exists public.tournaments (
  id uuid primary key default gen_random_uuid(),
  owner_league_id text not null references public.leagues(id) on delete restrict,
  slug text not null unique,
  name text not null,
  short_name text,
  description text,
  start_date date,
  end_date date,
  status text not null default 'scheduled'
    check (status in ('scheduled','active','completed','cancelled')),
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  constraint tournaments_date_order_check
    check (start_date is null or end_date is null or end_date >= start_date)
);

alter table public.games
  add column if not exists tournament_id uuid
    references public.tournaments(id) on delete restrict;

alter table public.games alter column league_id drop not null;
alter table public.games alter column season_id drop not null;

alter table public.games
  add constraint games_competition_scope_check
  check (
    (tournament_id is null and league_id is not null and season_id is not null)
    or
    (tournament_id is not null and league_id is null and season_id is null and counts_for_standings = false)
  );

alter table public.tournaments enable row level security;
grant select on public.tournaments to anon, authenticated;
grant insert, update, delete on public.tournaments to authenticated;

drop policy if exists "Public can read published tournaments" on public.tournaments;
create policy "Public can read published tournaments"
  on public.tournaments for select to anon
  using (is_published = true);

drop policy if exists "Authenticated read published or managed tournaments" on public.tournaments;
create policy "Authenticated read published or managed tournaments"
  on public.tournaments for select to authenticated
  using (is_published = true or can_manage_league(owner_league_id));

drop policy if exists "League admins manage tournaments" on public.tournaments;
create policy "League admins manage tournaments"
  on public.tournaments for all to authenticated
  using (can_manage_league(owner_league_id))
  with check (can_manage_league(owner_league_id));

drop policy if exists "Read games in published seasons or managed leagues" on public.games;
create policy "Read games in published seasons or managed leagues"
  on public.games for select to anon
  using (
    exists (select 1 from public.seasons s where s.id = games.season_id and s.is_published = true)
    or exists (select 1 from public.tournaments t where t.id = games.tournament_id and t.is_published = true)
  );

drop policy if exists "Authenticated read published games or managed leagues" on public.games;
create policy "Authenticated read published games or managed leagues"
  on public.games for select to authenticated
  using (
    exists (select 1 from public.seasons s where s.id = games.season_id and s.is_published = true)
    or exists (select 1 from public.tournaments t where t.id = games.tournament_id and t.is_published = true)
    or can_manage_league(league_id)
    or exists (select 1 from public.tournaments t where t.id = games.tournament_id and can_manage_league(t.owner_league_id))
  );

drop policy if exists "League admins manage games" on public.games;
create policy "League admins manage games"
  on public.games for all to authenticated
  using (
    can_manage_league(league_id)
    or exists (select 1 from public.tournaments t where t.id = games.tournament_id and can_manage_league(t.owner_league_id))
  )
  with check (
    can_manage_league(league_id)
    or exists (select 1 from public.tournaments t where t.id = games.tournament_id and can_manage_league(t.owner_league_id))
  );

insert into public.tournaments (owner_league_id, slug, name, short_name, description, start_date, end_date, status, is_published)
values (
  'international-friendly-2026',
  'ahba-international-friendly',
  'AHBA International Friendly',
  'International Friendly',
  'AHBA international friendly games',
  '2027-03-30',
  '2027-03-31',
  'scheduled',
  true
)
on conflict (slug) do update
set name = excluded.name,
    short_name = excluded.short_name,
    description = excluded.description,
    start_date = excluded.start_date,
    end_date = excluded.end_date,
    is_published = true;

update public.games
set tournament_id = (select id from public.tournaments where slug = 'ahba-international-friendly'),
    league_id = null,
    season_id = null,
    counts_for_standings = false
where league_id = 'international-friendly-2026'
  and season_id = (select id from public.seasons where league_id = 'international-friendly-2026' order by start_date nulls last limit 1);

-- Keep the legacy league/season only as an internal owner scope for its team records.
update public.leagues
set is_published = false
where id = 'international-friendly-2026';
