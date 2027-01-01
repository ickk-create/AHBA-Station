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
     set status = 'final'
   where status = 'live'
     and scheduled_at is not null
     and scheduled_at <= now() - interval '3 hours';
  get diagnostics finished_count = row_count;

  return next;
end;
$$;

revoke all on function public.ahba_advance_game_statuses() from public, anon, authenticated;

do $$
declare
  existing_job record;
begin
  for existing_job in
    select jobid from cron.job where jobname = 'ahba-auto-game-status'
  loop
    perform cron.unschedule(existing_job.jobid);
  end loop;
end;
$$;

select cron.schedule(
  'ahba-auto-game-status',
  '* * * * *',
  'select public.ahba_advance_game_statuses();'
);
