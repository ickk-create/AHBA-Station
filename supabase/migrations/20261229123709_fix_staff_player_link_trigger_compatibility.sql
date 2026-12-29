CREATE OR REPLACE FUNCTION private.auto_link_global_player()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  normalized_name text;
  matched_ids uuid[];
  matched_id uuid;
  matched_display_name text;
  match_count integer;
  row_nationality text;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'ログイン状態を確認してから、もう一度保存してください。';
  END IF;

  normalized_name := pg_catalog.btrim(coalesce(new.name, ''));
  IF normalized_name = '' THEN
    RAISE EXCEPTION '氏名を入力してください。';
  END IF;

  -- Staff rows do not have a nationality column; read it safely when present.
  row_nationality := nullif(
    pg_catalog.btrim(coalesce(pg_catalog.to_jsonb(new)->>'nationality', '')),
    ''
  );

  IF new.player_id IS NOT NULL THEN
    SELECT p.display_name
      INTO matched_display_name
      FROM public.players p
     WHERE p.id = new.player_id;

    IF NOT FOUND THEN
      RAISE EXCEPTION '選択された選手マスターが見つかりません。';
    END IF;

    IF matched_display_name IS DISTINCT FROM normalized_name THEN
      UPDATE public.players
         SET display_name = normalized_name
       WHERE id = new.player_id;
    END IF;

    new.name := normalized_name;
    RETURN new;
  END IF;

  PERFORM pg_catalog.pg_advisory_xact_lock(
    pg_catalog.hashtextextended(pg_catalog.lower(normalized_name), 0)
  );

  SELECT pg_catalog.array_agg(p.id ORDER BY p.created_at, p.id),
         pg_catalog.count(*)::integer
    INTO matched_ids, match_count
    FROM public.players p
   WHERE pg_catalog.lower(pg_catalog.btrim(p.display_name)) = pg_catalog.lower(normalized_name)
      OR EXISTS (
        SELECT 1
          FROM pg_catalog.unnest(p.former_names) AS former_name
         WHERE pg_catalog.lower(pg_catalog.btrim(former_name)) = pg_catalog.lower(normalized_name)
      );

  IF match_count > 1 THEN
    RAISE EXCEPTION '同じ氏名の選手マスターが複数あります。選手マスターを確認してから登録してください。';
  ELSIF match_count = 1 THEN
    matched_id := matched_ids[1];
    SELECT p.display_name INTO matched_display_name
      FROM public.players p WHERE p.id = matched_id;
    new.player_id := matched_id;
    new.name := matched_display_name;
  ELSE
    INSERT INTO public.players (display_name, nationality, is_active)
    VALUES (normalized_name, row_nationality, true)
    RETURNING id INTO new.player_id;
    new.name := normalized_name;
  END IF;

  RETURN new;
END;
$function$;
