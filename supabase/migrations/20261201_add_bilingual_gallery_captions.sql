-- Add bilingual captions to Gallery posts without removing or rewriting
-- existing image URLs, storage paths, IDs, or legacy caption columns.
begin;

alter table public.gallery_posts
  add column if not exists title_en text not null default '',
  add column if not exists title_hi text not null default '',
  add column if not exists description_en text not null default '',
  add column if not exists description_hi text not null default '';

-- Preserve existing captions as Hindi originals. English fields remain empty
-- until a human-approved translation is entered in the Pandit dashboard.
update public.gallery_posts
set
  title_hi = case when btrim(title_hi) = '' then title else title_hi end,
  description_hi = case when btrim(description_hi) = '' then description else description_hi end
where btrim(title_hi) = '' or btrim(description_hi) = '';

comment on column public.gallery_posts.title_en is 'Human-reviewed English photo title';
comment on column public.gallery_posts.title_hi is 'Human-reviewed Hindi photo title; existing legacy title is backfilled here';
comment on column public.gallery_posts.description_en is 'Human-reviewed English photo description';
comment on column public.gallery_posts.description_hi is 'Human-reviewed Hindi photo description; existing legacy description is backfilled here';

commit;
