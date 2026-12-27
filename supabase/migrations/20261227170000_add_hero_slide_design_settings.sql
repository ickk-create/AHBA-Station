alter table public.hero_slides
  add column if not exists design_settings jsonb not null default '{}'::jsonb;

comment on column public.hero_slides.design_settings is
  'Per-slide visual settings: alignment, accent_color, overlay_opacity, image_position.';
