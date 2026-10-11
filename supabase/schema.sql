-- Baglamukhi Siddhi: public gallery, daily darshan and WhatsApp booking workflow.
-- IMPORTANT: Replace every occurrence of pandit@example.com with the exact admin email
-- before running this script. Create ONLY that auth user in Supabase Authentication > Users.
-- Disable public signups in Authentication settings after creating the admin account.

create extension if not exists pgcrypto;

create table if not exists public.gallery_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 120),
  description text not null default '' check (char_length(description) <= 2000),
  image_url text not null,
  storage_path text not null unique,
  created_at timestamptz not null default now()
);

create table if not exists public.daily_darshan (
  id uuid primary key default gen_random_uuid(),
  title text not null default 'Daily Darshan' check (char_length(title) between 1 and 120),
  caption text not null default '' check (char_length(caption) <= 2000),
  image_url text not null,
  storage_path text not null unique,
  darshan_date date not null default (now() at time zone 'Asia/Kolkata')::date,
  created_at timestamptz not null default now()
);
create index if not exists daily_darshan_date_idx on public.daily_darshan (darshan_date desc, created_at desc);

alter table public.gallery_posts enable row level security;
alter table public.daily_darshan enable row level security;
grant select on public.gallery_posts, public.daily_darshan to anon, authenticated;
grant insert, update, delete on public.gallery_posts, public.daily_darshan to authenticated;

drop policy if exists "Gallery is public to read" on public.gallery_posts;
create policy "Gallery is public to read" on public.gallery_posts for select to anon, authenticated using (true);
drop policy if exists "Only pandit can insert gallery posts" on public.gallery_posts;
create policy "Only pandit can insert gallery posts" on public.gallery_posts for insert to authenticated with check (lower(auth.jwt() ->> 'email') = lower('pandit@example.com'));
drop policy if exists "Only pandit can update gallery posts" on public.gallery_posts;
create policy "Only pandit can update gallery posts" on public.gallery_posts for update to authenticated using (lower(auth.jwt() ->> 'email') = lower('pandit@example.com')) with check (lower(auth.jwt() ->> 'email') = lower('pandit@example.com'));
drop policy if exists "Only pandit can delete gallery posts" on public.gallery_posts;
create policy "Only pandit can delete gallery posts" on public.gallery_posts for delete to authenticated using (lower(auth.jwt() ->> 'email') = lower('pandit@example.com'));

drop policy if exists "Daily darshan is public to read" on public.daily_darshan;
create policy "Daily darshan is public to read" on public.daily_darshan for select to anon, authenticated using (true);
drop policy if exists "Only pandit can publish darshan" on public.daily_darshan;
create policy "Only pandit can publish darshan" on public.daily_darshan for insert to authenticated with check (lower(auth.jwt() ->> 'email') = lower('pandit@example.com'));
drop policy if exists "Only pandit can update darshan" on public.daily_darshan;
create policy "Only pandit can update darshan" on public.daily_darshan for update to authenticated using (lower(auth.jwt() ->> 'email') = lower('pandit@example.com')) with check (lower(auth.jwt() ->> 'email') = lower('pandit@example.com'));
drop policy if exists "Only pandit can delete darshan" on public.daily_darshan;
create policy "Only pandit can delete darshan" on public.daily_darshan for delete to authenticated using (lower(auth.jwt() ->> 'email') = lower('pandit@example.com'));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gallery', 'gallery', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

drop policy if exists "Public can view gallery images" on storage.objects;
create policy "Public can view gallery images" on storage.objects for select to anon, authenticated using (bucket_id = 'gallery');
drop policy if exists "Only pandit can upload gallery images" on storage.objects;
create policy "Only pandit can upload gallery images" on storage.objects for insert to authenticated with check (bucket_id = 'gallery' and lower(auth.jwt() ->> 'email') = lower('pandit@example.com'));
drop policy if exists "Only pandit can delete gallery images" on storage.objects;
create policy "Only pandit can delete gallery images" on storage.objects for delete to authenticated using (bucket_id = 'gallery' and lower(auth.jwt() ->> 'email') = lower('pandit@example.com'));
drop policy if exists "Only pandit can update gallery images" on storage.objects;
create policy "Only pandit can update gallery images" on storage.objects for update to authenticated using (bucket_id = 'gallery' and lower(auth.jwt() ->> 'email') = lower('pandit@example.com')) with check (bucket_id = 'gallery' and lower(auth.jwt() ->> 'email') = lower('pandit@example.com'));
