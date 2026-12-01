-- Align the existing bilingual Gallery table with supabase/schema.sql.
-- These checks only constrain future caption lengths; they do not rewrite data.
begin;

do $$
begin
  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.gallery_posts'::regclass
      and conname = 'gallery_posts_title_en_check'
  ) then
    alter table public.gallery_posts
      add constraint gallery_posts_title_en_check
      check (char_length(title_en) <= 120) not valid;
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.gallery_posts'::regclass
      and conname = 'gallery_posts_title_hi_check'
  ) then
    alter table public.gallery_posts
      add constraint gallery_posts_title_hi_check
      check (char_length(title_hi) <= 120) not valid;
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.gallery_posts'::regclass
      and conname = 'gallery_posts_description_en_check'
  ) then
    alter table public.gallery_posts
      add constraint gallery_posts_description_en_check
      check (char_length(description_en) <= 2000) not valid;
  end if;

  if not exists (
    select 1 from pg_constraint
    where conrelid = 'public.gallery_posts'::regclass
      and conname = 'gallery_posts_description_hi_check'
  ) then
    alter table public.gallery_posts
      add constraint gallery_posts_description_hi_check
      check (char_length(description_hi) <= 2000) not valid;
  end if;
end
$$;

-- Validate existing rows as well as enforcing the checks for future writes.
alter table public.gallery_posts
  validate constraint gallery_posts_title_en_check,
  validate constraint gallery_posts_title_hi_check,
  validate constraint gallery_posts_description_en_check,
  validate constraint gallery_posts_description_hi_check;

commit;
