create or replace function public.transfer_player_affiliation(
  p_source_affiliation_id uuid,
  p_target_team_id uuid,
  p_target_season_id uuid,
  p_reason text,
  p_counterpart_team_id uuid default null,
  p_effective_date date default current_date,
  p_notes text default null
)
returns uuid
language plpgsql
set search_path to 'public'
as $function$
declare
  v_source public.team_players%rowtype;
  v_target_league_id text;
  v_source_league_id text;
  v_counterpart_league_id text;
  v_new_affiliation_id uuid;
  v_movement_id uuid;
  v_user_id uuid := auth.uid();
  v_contract_count integer := 0;
begin
  if v_user_id is null then raise exception '認証が必要です。'; end if;
  if p_reason not in ('trade','pre_sign','draft','sign','waiver','release','remove','receive','free_agency','contract_expired','retirement','other','suspended') then
    raise exception '移籍理由が不正です。';
  end if;
  if p_reason = 'trade' and p_counterpart_team_id is null then
    raise exception 'トレード相手チームを指定してください。';
  end if;
  if p_reason in ('trade','pre_sign','draft','sign','waiver','receive','free_agency','other') and (p_target_team_id is null or p_target_season_id is null) then
    raise exception '移籍先チームとシーズンを指定してください。';
  end if;
  if p_target_team_id is null and p_target_season_id is not null then
    raise exception '移籍先シーズンの指定が不正です。';
  end if;

  select * into v_source
  from public.team_players
  where id=p_source_affiliation_id
    and player_id is not null
    and season_id is not null
    and tournament_id is null
    and is_active=true
  for update;
  if not found then raise exception '移籍元の有効な所属が見つかりません。'; end if;

  select league_id into v_source_league_id
  from public.teams where id=v_source.team_id;
  if v_source_league_id is null then raise exception '移籍元リーグを特定できません。'; end if;
  if not (can_manage_league(v_source_league_id) or is_ahba_admin()) then
    raise exception '移籍元リーグの管理権限がありません。';
  end if;

  if p_target_team_id is not null then
    select t.league_id into v_target_league_id
    from public.teams t
    join public.seasons s on s.id=p_target_season_id
    where t.id=p_target_team_id and t.league_id=s.league_id;
    if v_target_league_id is null then
      raise exception '移籍先チームとシーズンのリーグが一致しません。';
    end if;
    if v_target_league_id <> v_source_league_id then
      raise exception '移籍先は移籍元と同じリーグのチームを指定してください。';
    end if;
    if p_target_team_id=v_source.team_id then raise exception '移籍元と移籍先が同じチームです。'; end if;
    if not (can_manage_league(v_target_league_id) or is_ahba_admin()) then
      raise exception '移籍先リーグの管理権限がありません。';
    end if;
    if exists(
      select 1 from public.team_players
      where player_id=v_source.player_id
        and team_id=p_target_team_id
        and season_id=p_target_season_id
        and is_active=true
    ) then raise exception '移籍先チームにこの選手は既に登録されています。'; end if;
  end if;

  if p_reason='trade' then
    select league_id into v_counterpart_league_id
    from public.teams where id=p_counterpart_team_id;
    if v_counterpart_league_id is distinct from v_source_league_id then
      raise exception 'トレード相手は同じリーグのチームを指定してください。';
    end if;
  end if;

  update public.team_players
  set is_active=false, updated_at=now()
  where id=p_source_affiliation_id;

  if p_target_team_id is not null then
    insert into public.team_players(
      team_id,season_id,name,jersey_number,position,nationality,batting_hand,
      throwing_hand,profile,notes,is_active,sort_order,player_id,tournament_id,
      acquisition_type,draft_round
    )
    values(
      p_target_team_id,p_target_season_id,v_source.name,v_source.jersey_number,
      v_source.position,v_source.nationality,v_source.batting_hand,v_source.throwing_hand,
      v_source.profile,v_source.notes,true,v_source.sort_order,v_source.player_id,null,
      'receive',null
    )
    returning id into v_new_affiliation_id;
  end if;

  update public.player_contracts
  set contract_status='ended',end_date=coalesce(p_effective_date,current_date),updated_at=now()
  where player_id=v_source.player_id
    and team_id=v_source.team_id
    and contract_status='active';
  get diagnostics v_contract_count=row_count;

  if v_contract_count>0 and p_target_team_id is not null then
    insert into public.player_contracts(
      player_id,team_id,league_id,start_date,contract_status,notes,created_by
    )
    values(
      v_source.player_id,p_target_team_id,v_target_league_id,
      coalesce(p_effective_date,current_date),'active','移籍に伴う契約登録',v_user_id
    );
  end if;

  insert into public.player_movement_history(
    player_id,from_team_id,to_team_id,from_season_id,to_season_id,reason,
    counterpart_team_id,effective_date,notes,created_by
  )
  values(
    v_source.player_id,v_source.team_id,p_target_team_id,v_source.season_id,
    p_target_season_id,p_reason,p_counterpart_team_id,
    coalesce(p_effective_date,current_date),nullif(trim(p_notes),''),v_user_id
  )
  returning id into v_movement_id;

  insert into public.player_audit_logs(player_id,actor_user_id,action,reason,details)
  values(
    v_source.player_id,v_user_id,'affiliation_transferred',p_reason,
    jsonb_build_object(
      'league_id',v_source_league_id,
      'from_team_id',v_source.team_id,
      'to_team_id',p_target_team_id,
      'from_season_id',v_source.season_id,
      'to_season_id',p_target_season_id,
      'movement_id',v_movement_id,
      'new_affiliation_id',v_new_affiliation_id,
      'counterpart_team_id',p_counterpart_team_id,
      'effective_date',coalesce(p_effective_date,current_date)
    )
  );
  return v_movement_id;
end;
$function$;