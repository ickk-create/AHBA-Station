alter table public.games
  drop constraint if exists games_check1;

alter table public.games
  add constraint games_check1
  check (
    status <> 'final'
    or (
      (home_score is not null and away_score is not null)
      or counts_for_standings = false
    )
  );

create or replace function public.ahba_advance_game_statuses()
returns table (started_count integer, finished_count integer)
language plpgsql
set search_path = public
as $$
begin
  update public.games
     set status = 'live'
   where status = 'scheduled'
     and scheduled_at is not null
     and scheduled_at <= now();
  get diagnostics started_count = row_count;

  update public.games
     set status = 'final',
         counts_for_standings = case
           when home_score is null or away_score is null then false
           else counts_for_standings
         end
   where status = 'live'
     and scheduled_at is not null
     and scheduled_at <= now() - interval '3 hours';
  get diagnostics finished_count = row_count;

  return next;
end;
$$;

revoke all on function public.ahba_advance_game_statuses() from public, anon, authenticated;
