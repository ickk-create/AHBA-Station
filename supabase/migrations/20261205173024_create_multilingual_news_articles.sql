create table public.news_articles (
  id text primary key,
  date date not null default current_date,
  category jsonb not null default '{}'::jsonb check (jsonb_typeof(category) = 'object'),
  issuer jsonb not null default '{"id":"ahba","name":"AHBA"}'::jsonb check (jsonb_typeof(issuer) = 'object'),
  title jsonb not null default '{}'::jsonb check (jsonb_typeof(title) = 'object'),
  body jsonb not null default '{}'::jsonb check (jsonb_typeof(body) = 'object'),
  images text[] not null default '{}'::text[],
  published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index news_articles_published_date_idx
  on public.news_articles (date desc, created_at desc)
  where published = true;

alter table public.news_articles enable row level security;

grant select on public.news_articles to anon, authenticated;
grant insert, update, delete on public.news_articles to authenticated;

create policy "Public can read published news"
  on public.news_articles
  for select
  to anon, authenticated
  using (published = true);

create policy "AHBA admins can manage all news"
  on public.news_articles
  for all
  to authenticated
  using (public.is_ahba_admin())
  with check (public.is_ahba_admin());

insert into public.news_articles (id, date, category, issuer, title, body, images, published)
values
(
  'notice-001', '2026-09-23',
  '{"ja":"NEWS","ko":"NEWS","en":"NEWS","zh":"NEWS"}'::jsonb,
  '{"id":"ahba","name":"AHBA"}'::jsonb,
  '{"ja":"AHBA Stationを更新しました","ko":"AHBA Station을 업데이트했습니다","en":"AHBA Station has been updated","zh":"AHBA Station 已更新"}'::jsonb,
  '{"ja":"試合情報・日程・リーグ紹介などのページを更新しました。","ko":"경기 정보·일정·리그 소개 등의 페이지를 업데이트했습니다.","en":"Game information, schedules, and league information have been updated.","zh":"比賽信息、日程和聯賽介紹等頁面已更新。"}'::jsonb,
  '{}'::text[], true
),
(
  'notice-002', '2026-09-20',
  '{"ja":"INFO","ko":"INFO","en":"INFO","zh":"INFO"}'::jsonb,
  '{"id":"ahba","name":"AHBA"}'::jsonb,
  '{"ja":"国際親善試合の試合情報を掲載しました","ko":"국제 친선 경기 정보를 게시했습니다","en":"International Friendly game information is now available","zh":"國際友誼賽比賽信息已發佈"}'::jsonb,
  '{"ja":"AHBAで開催された国際親善試合の結果を掲載しています。","ko":"AHBA에서 개최된 국제 친선 경기 결과를 확인할 수 있습니다.","en":"Results from the AHBA International Friendly are now available.","zh":"現在可以查看AHBA國際友誼賽的比賽結果。"}'::jsonb,
  '{}'::text[], true
),
(
  'notice-003', '2026-09-28',
  '{"ja":"UPDATE","ko":"UPDATE","en":"UPDATE","zh":"UPDATE"}'::jsonb,
  '{"id":"ahba","name":"AHBA"}'::jsonb,
  '{"ja":"リーグ情報を更新しました","ko":"리그 정보를 업데이트했습니다","en":"League information has been updated","zh":"聯賽信息已更新"}'::jsonb,
  '{"ja":"リーグ情報を更新しました。","ko":"리그 정보를 업데이트했습니다.","en":"League information has been updated.","zh":"聯賽信息已更新。"}'::jsonb,
  '{}'::text[], true
),
(
  'notice-004', '2026-11-29',
  '{"ja":"UPDATE","ko":"UPDATE","en":"UPDATE","zh":"UPDATE"}'::jsonb,
  '{"id":"ahba","name":"AHBA"}'::jsonb,
  '{"ja":"AHBA公式サイトを更新しました","ko":"AHBA 공식 사이트를 업데이트했습니다","en":"AHBA Official Website Updated","zh":"AHBA 官方網站已更新"}'::jsonb,
  '{"ja":"AHBA公式サイトを更新しました。\n今後も各種情報を発信していきます。","ko":"AHBA 공식 사이트를 업데이트했습니다.","en":"The AHBA official website has been updated.","zh":"AHBA 官方網站已更新。"}'::jsonb,
  array['./images/news/IMG_1238.jpeg']::text[], true
)
on conflict (id) do nothing;
