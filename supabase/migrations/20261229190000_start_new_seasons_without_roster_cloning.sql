-- New seasons start without copying teams or season-specific rosters from prior seasons.
CREATE OR REPLACE FUNCTION public.save_league_season(
  target_season_id uuid, target_league_id text, target_name text,
  target_start_date date, target_end_date date,
  target_is_current boolean, target_is_published boolean,
  target_is_archived boolean DEFAULT false
)
RETURNS uuid LANGUAGE plpgsql SET search_path TO ''
AS $function$
DECLARE saved_season_id uuid;
BEGIN
  IF auth.uid() IS NULL THEN RAISE EXCEPTION 'Authentication required'; END IF;
  IF target_league_id IS NULL OR NOT public.can_manage_league(target_league_id) THEN
    RAISE EXCEPTION 'You do not have permission to manage this league';
  END IF;
  IF target_name IS NULL OR length(btrim(target_name)) = 0 THEN RAISE EXCEPTION 'Season name is required'; END IF;
  IF target_start_date IS NOT NULL AND target_end_date IS NOT NULL AND target_start_date > target_end_date THEN
    RAISE EXCEPTION 'Start date must be on or before end date';
  END IF;
  IF target_end_date IS NOT NULL AND target_end_date < current_date THEN
    target_is_archived := true; target_is_current := false;
  END IF;
  IF coalesce(target_is_archived, false) AND coalesce(target_is_current, false) THEN
    RAISE EXCEPTION 'An archived season cannot be current';
  END IF;
  PERFORM pg_advisory_xact_lock(hashtextextended(target_league_id, 0));
  IF coalesce(target_is_current, false) THEN
    UPDATE public.seasons SET is_current = false
     WHERE league_id = target_league_id
       AND (target_season_id IS NULL OR id <> target_season_id)
       AND is_current = true;
  END IF;
  IF target_season_id IS NULL THEN
    INSERT INTO public.seasons (league_id,name,start_date,end_date,is_current,is_published,is_archived)
    VALUES (target_league_id,btrim(target_name),target_start_date,target_end_date,
      coalesce(target_is_current,false),coalesce(target_is_published,false),coalesce(target_is_archived,false))
    RETURNING id INTO saved_season_id;
  ELSE
    UPDATE public.seasons
       SET name=btrim(target_name), start_date=target_start_date, end_date=target_end_date,
           is_current=coalesce(target_is_current,false), is_published=coalesce(target_is_published,false),
           is_archived=coalesce(target_is_archived,false)
     WHERE id=target_season_id AND league_id=target_league_id
    RETURNING id INTO saved_season_id;
    IF saved_season_id IS NULL THEN RAISE EXCEPTION 'Season not found in the selected league'; END IF;
  END IF;
  IF coalesce(target_is_archived,false) THEN
    UPDATE public.teams t SET is_active=false
      FROM public.season_teams st
     WHERE st.season_id=saved_season_id AND st.team_id=t.id AND t.league_id=target_league_id;
  END IF;
  RETURN saved_season_id;
END;
$function$;
