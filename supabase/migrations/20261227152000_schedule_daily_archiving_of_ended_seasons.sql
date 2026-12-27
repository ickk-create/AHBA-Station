select cron.schedule(
  'ahba-archive-ended-seasons',
  '10 0 * * *',
  $job$
    with archived_seasons as (
      update public.seasons
         set is_current = false,
             is_archived = true
       where end_date is not null
         and end_date < current_date
         and (is_current = true or is_archived = false)
      returning id
    )
    update public.teams t
       set is_active = false
      from public.season_teams st
      join public.seasons s on s.id = st.season_id
     where st.team_id = t.id
       and s.is_archived = true
       and s.end_date is not null
       and s.end_date < current_date
       and t.is_active = true;
  $job$
);