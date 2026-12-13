create or replace function private.auto_link_global_player()
returns trigger
language plpgsql
security definer
set search_path to ''
as $function$
declare
  normalized_name text;
  matched_ids uuid[];
  matched_id uuid;
  matched_display_name text;
  match_count integer;
begin
  if auth.uid() is null then
    raise exception 'ログイン状態を確認してから、もう一度保存してください。';
  end if;

  normalized_name := pg_catalog.btrim(coalesce(new.name, ''));
  if normalized_name = '' then
    raise exception '氏名を入力してください。';
  end if;

  if new.player_id is not null then
    select p.display_name
      into matched_display_name
      from public.players p
     where p.id = new.player_id;

    if not found then
      raise exception '選択された選手マスターが見つかりません。';
    end if;

    if matched_display_name is distinct from normalized_name then
      update public.players
         set display_name = normalized_name
       where id = new.player_id;
    end if;

    new.name := normalized_name;
    return new;
  end if;

  perform pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(pg_catalog.lower(normalized_name), 0)
  );

  select pg_catalog.array_agg(p.id order by p.created_at, p.id),
         pg_catalog.count(*)::integer
    into matched_ids, match_count
    from public.players p
   where pg_catalog.lower(pg_catalog.btrim(p.display_name)) = pg_catalog.lower(normalized_name)
      or exists (
        select 1
          from pg_catalog.unnest(p.former_names) as former_name
         where pg_catalog.lower(pg_catalog.btrim(former_name)) = pg_catalog.lower(normalized_name)
      );

  if match_count > 1 then
    raise exception '同じ氏名の選手マスターが複数あります。選手マスターを確認してから登録してください。';
  elsif match_count = 1 then
    matched_id := matched_ids[1];
    select p.display_name into matched_display_name
      from public.players p where p.id = matched_id;
    new.player_id := matched_id;
    new.name := matched_display_name;
  else
    insert into public.players (display_name, nationality, is_active)
    values (
      normalized_name,
      nullif(pg_catalog.btrim(coalesce(new.nationality, '')), ''),
      true
    )
    returning id into new.player_id;
    new.name := normalized_name;
  end if;

  return new;
end;
$function$;
