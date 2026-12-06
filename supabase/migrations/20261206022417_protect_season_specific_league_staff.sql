alter table public.league_staff
  drop constraint if exists league_staff_season_id_fkey;
alter table public.league_staff
  add constraint league_staff_season_id_fkey
  foreign key (season_id) references public.seasons(id) on delete restrict;
