-- Baglamukhi Siddhi: database tables, security rules (RLS) and storage.
--
-- HOW TO RUN
-- 1. Replace pandit@example.com below (it appears ONCE, in is_pandit_admin) with the
--    exact admin email. It must match PANDIT_ADMIN_EMAIL in your hosting settings.
-- 2. Supabase Dashboard → SQL Editor → New query → paste this whole file → Run.
-- 3. It is safe to run again later: it only creates what is missing and
--    re-creates the security policies.
--
-- Authentication settings (Supabase Dashboard → Authentication):
--   • Disable "Allow new users to sign up" after the admin account exists.
--   • Set minimum password length to 12+ and enable leaked password protection.

create extension if not exists pgcrypto;

-- ---------------------------------------------------------------------------
-- Admin check used by every write policy. Change the email in ONE place.
-- ---------------------------------------------------------------------------
create or replace function public.is_pandit_admin()
returns boolean
language sql
stable
set search_path = ''
as $$
  select coalesce(lower(auth.jwt() ->> 'email') = lower('pandit@example.com'), false);
$$;

-- ---------------------------------------------------------------------------
-- Gallery and Daily Darshan (public read, admin write)
-- ---------------------------------------------------------------------------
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

-- ---------------------------------------------------------------------------
-- Client reviews (public read, admin write)
-- ---------------------------------------------------------------------------
create table if not exists public.client_reviews (
  id uuid primary key default gen_random_uuid(),
  client_name text not null default 'Devotee' check (char_length(client_name) between 1 and 100),
  puja_name text not null check (char_length(puja_name) between 1 and 150),
  review_text text not null check (char_length(review_text) between 1 and 3000),
  image_url text,
  storage_path text,
  review_date date not null default (now() at time zone 'Asia/Kolkata')::date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.client_reviews add column if not exists updated_at timestamptz not null default now();
create index if not exists client_reviews_date_idx on public.client_reviews (review_date desc, created_at desc);

-- ---------------------------------------------------------------------------
-- Havan booking inquiries: PRIVATE. Contains devotees' names and phone numbers.
-- Only the website server (service role key) can read or write. No public access.
-- ---------------------------------------------------------------------------
create table if not exists public.havan_bookings (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  phone text not null check (char_length(phone) between 10 and 20),
  puja_type text not null check (char_length(puja_type) between 1 and 200),
  description text check (description is null or char_length(description) <= 2000),
  preferred_date date,
  puja_mode text,
  city text,
  status text not null default 'new',
  created_at timestamptz not null default now()
);
alter table public.havan_bookings add column if not exists status text not null default 'new';
alter table public.havan_bookings add column if not exists preferred_date date;
alter table public.havan_bookings add column if not exists puja_mode text;
alter table public.havan_bookings add column if not exists city text;
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'havan_bookings_status_check') then
    alter table public.havan_bookings
      add constraint havan_bookings_status_check check (status in ('new', 'contacted', 'booked', 'closed'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'havan_bookings_mode_check') then
    alter table public.havan_bookings
      add constraint havan_bookings_mode_check check (puja_mode is null or puja_mode in ('temple', 'online', 'unsure'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'havan_bookings_city_check') then
    alter table public.havan_bookings
      add constraint havan_bookings_city_check check (city is null or char_length(city) <= 100);
  end if;
end $$;
create index if not exists havan_bookings_created_idx on public.havan_bookings (created_at desc);
create index if not exists havan_bookings_phone_idx on public.havan_bookings (phone, created_at desc);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.gallery_posts enable row level security;
alter table public.daily_darshan enable row level security;
alter table public.client_reviews enable row level security;
alter table public.havan_bookings enable row level security;

-- Remove every existing policy on these tables (including any created by hand
-- in the dashboard) so only the policies below apply.
do $$
declare pol record;
begin
  for pol in
    select policyname, tablename from pg_policies
    where schemaname = 'public'
      and tablename in ('gallery_posts', 'daily_darshan', 'client_reviews', 'havan_bookings')
  loop
    execute format('drop policy if exists %I on public.%I', pol.policyname, pol.tablename);
  end loop;
end $$;

-- Table privileges
revoke all on public.gallery_posts, public.daily_darshan, public.client_reviews from anon, authenticated;
grant select on public.gallery_posts, public.daily_darshan, public.client_reviews to anon, authenticated;
grant insert, update, delete on public.gallery_posts, public.daily_darshan, public.client_reviews to authenticated;
revoke all on public.havan_bookings from anon, authenticated;

-- Public read
create policy "Public can read gallery" on public.gallery_posts for select to anon, authenticated using (true);
create policy "Public can read darshan" on public.daily_darshan for select to anon, authenticated using (true);
create policy "Public can read reviews" on public.client_reviews for select to anon, authenticated using (true);

-- Admin write
create policy "Admin inserts gallery" on public.gallery_posts for insert to authenticated with check (public.is_pandit_admin());
create policy "Admin updates gallery" on public.gallery_posts for update to authenticated using (public.is_pandit_admin()) with check (public.is_pandit_admin());
create policy "Admin deletes gallery" on public.gallery_posts for delete to authenticated using (public.is_pandit_admin());

create policy "Admin inserts darshan" on public.daily_darshan for insert to authenticated with check (public.is_pandit_admin());
create policy "Admin updates darshan" on public.daily_darshan for update to authenticated using (public.is_pandit_admin()) with check (public.is_pandit_admin());
create policy "Admin deletes darshan" on public.daily_darshan for delete to authenticated using (public.is_pandit_admin());

create policy "Admin inserts reviews" on public.client_reviews for insert to authenticated with check (public.is_pandit_admin());
create policy "Admin updates reviews" on public.client_reviews for update to authenticated using (public.is_pandit_admin()) with check (public.is_pandit_admin());
create policy "Admin deletes reviews" on public.client_reviews for delete to authenticated using (public.is_pandit_admin());

-- havan_bookings: intentionally NO policies. With RLS on and no policies,
-- the public (anon) key and logged-in users get nothing. The server's
-- service role key bypasses RLS.

-- ---------------------------------------------------------------------------
-- Storage: public "gallery" bucket. Images are viewed through their public URL;
-- only the admin can list, upload, change or delete files.
-- ---------------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('gallery', 'gallery', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update set public = true, file_size_limit = 5242880, allowed_mime_types = array['image/jpeg', 'image/png', 'image/webp'];

drop policy if exists "Public can view gallery images" on storage.objects;
drop policy if exists "Only pandit can list gallery images" on storage.objects;
drop policy if exists "Only pandit can upload gallery images" on storage.objects;
drop policy if exists "Only pandit can delete gallery images" on storage.objects;
drop policy if exists "Only pandit can update gallery images" on storage.objects;

-- Public URLs of a public bucket work without a select policy; this stops
-- anyone from listing every file in the bucket through the API.
create policy "Only pandit can list gallery images" on storage.objects for select to authenticated using (bucket_id = 'gallery' and public.is_pandit_admin());
create policy "Only pandit can upload gallery images" on storage.objects for insert to authenticated with check (bucket_id = 'gallery' and public.is_pandit_admin());
create policy "Only pandit can update gallery images" on storage.objects for update to authenticated using (bucket_id = 'gallery' and public.is_pandit_admin()) with check (bucket_id = 'gallery' and public.is_pandit_admin());
create policy "Only pandit can delete gallery images" on storage.objects for delete to authenticated using (bucket_id = 'gallery' and public.is_pandit_admin());

-- ---------------------------------------------------------------------------
-- Check (optional): run these after the script. Expected:
--   relrowsecurity = true for all four tables;
--   no rows for havan_bookings in pg_policies.
-- select relname, relrowsecurity from pg_class where relname in ('gallery_posts','daily_darshan','client_reviews','havan_bookings');
-- select tablename, policyname, roles, cmd from pg_policies where schemaname = 'public' order by tablename;