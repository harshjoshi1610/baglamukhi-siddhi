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
  select coalesce(lower(auth.jwt() ->> 'email') = lower('baglamukhimandir01@gmail.com'), false);
$$;

-- ---------------------------------------------------------------------------
-- Gallery and Daily Darshan (public read, admin write)
-- ---------------------------------------------------------------------------
create table if not exists public.gallery_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 120),
  description text not null default '' check (char_length(description) <= 2000),
  -- English/Hindi public captions. Legacy title/description remain for compatibility.
  title_en text not null default '' check (char_length(title_en) <= 120),
  title_hi text not null default '' check (char_length(title_hi) <= 120),
  description_en text not null default '' check (char_length(description_en) <= 2000),
  description_hi text not null default '' check (char_length(description_hi) <= 2000),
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
-- Pujas (public read, admin write). Managed from the dashboard's "Pujas" section.
-- Hawan and "Other Requirement" are fixed in the website code and are not stored here.
-- Pinned pujas (maximum 6) are shown as cards on the Pujas page, with an optional photo.
-- ---------------------------------------------------------------------------
create table if not exists public.pujas (
  id text primary key check (id ~ '^[a-z0-9][a-z0-9-]{0,79}$' and id not in ('hawan', 'other')),
  name_en text not null check (char_length(btrim(name_en)) between 1 and 120),
  name_hi text not null default '' check (char_length(name_hi) <= 120),
  desc_en text not null default '' check (char_length(desc_en) <= 600),
  desc_hi text not null default '' check (char_length(desc_hi) <= 600),
  -- Name saved with bookings; kept when a puja is renamed so old bookings still match.
  stored_name text check (stored_name is null or char_length(stored_name) <= 200),
  pinned boolean not null default false,
  sort_order integer not null default 0,
  image_url text,
  storage_path text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists pujas_order_idx on public.pujas (pinned desc, sort_order, id);

-- No more than 6 pinned pujas, checked by the database itself.
create or replace function public.pujas_pin_limit()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if (select count(*) from public.pujas where pinned) > 6 then
    raise exception 'Maximum 6 pujas can be pinned. Unpin one first.' using errcode = 'check_violation';
  end if;
  return null;
end;
$$;
drop trigger if exists pujas_pin_limit on public.pujas;
create constraint trigger pujas_pin_limit
  after insert or update of pinned on public.pujas
  for each row when (new.pinned)
  execute function public.pujas_pin_limit();

-- Starting list (the pujas the website showed before this feature).
-- Added only when the table is empty, so running this file again never
-- brings back pujas that were deleted from the dashboard.
insert into public.pujas (id, name_en, name_hi, desc_en, desc_hi, stored_name, pinned, sort_order)
select * from (values
  ('puja', 'Maa Baglamukhi Puja', 'माँ बगलामुखी पूजा', 'Traditional worship with devotional offerings and prayers to Maa Baglamukhi.', 'माँ बगलामुखी की पारंपरिक उपासना, जिसमें अर्पण और प्रार्थना शामिल हैं।', null, true, 10),
  ('anushthan', 'Maa Baglamukhi Anushthan', 'माँ बगलामुखी अनुष्ठान', 'An extended devotional observance. Ask about the sankalp and how the ritual is arranged.', 'विस्तृत भक्ति अनुष्ठान। संकल्प और अनुष्ठान की व्यवस्था के बारे में पूछें।', null, true, 20),
  ('jyotish', 'Jyotish Consultation', 'ज्योतिष परामर्श', 'Discuss your questions in a consultation rooted in the Jyotish tradition.', 'ज्योतिष परंपरा पर आधारित परामर्श में अपने प्रश्नों पर चर्चा करें।', null, true, 30),
  ('saptashati', 'Saptashati Path', 'सप्तशती पाठ', 'A devotional recitation service associated with Durga Saptashati.', 'दुर्गा सप्तशती के पाठ से संबंधित धार्मिक पाठ सेवा।', null, true, 40),
  ('navchandi', 'Navchandi Path', 'नवचंडी पाठ', 'A religious ritual associated with Navchandi Path.', 'नवचंडी पाठ से संबंधित धार्मिक अनुष्ठान।', null, true, 50),
  ('shatru-vijay', 'Prayers for Strength in Conflict', 'विवाद के समय धैर्य की प्रार्थना', 'Ask about Baglamukhi worship and a sankalp for courage and composure during a conflict.', 'विवाद के समय साहस और धैर्य के संकल्प के लिए माँ बगलामुखी की उपासना के बारे में पूछें।', 'Victory Over Enemies', false, 10),
  ('rajnitik-vijay', 'Prayers for Public Life', 'सार्वजनिक जीवन के लिए प्रार्थना', 'Ask about a devotional sankalp for clarity and steadiness in public life.', 'सार्वजनिक जीवन में स्पष्टता और धैर्य के लिए भक्ति संकल्प के बारे में पूछें।', 'Political Victory', false, 20),
  ('lakshmi', 'Wealth and Prosperity', 'लक्ष्मी प्राप्ति', 'Ask about puja for wealth, prosperity, and the blessings of Maa Lakshmi.', 'धन, समृद्धि एवं माँ लक्ष्मी की कृपा हेतु पूजा की जानकारी लें।', null, false, 30),
  ('vyapar-vriddhi', 'Business Growth', 'व्यापार वृद्धि एवं उन्नति', 'Ask about worship services associated with business growth.', 'व्यापार में उन्नति की कामना के लिए पूजा संबंधी जानकारी लें।', null, false, 40),
  ('vyapar-suraksha', 'Business Protection', 'व्यापार सुरक्षा', 'Enquire about religious rituals related to business protection.', 'व्यापार से संबंधित आध्यात्मिक अनुष्ठान की जानकारी प्राप्त करें।', null, false, 50),
  ('court-case', 'Prayers During a Court Case', 'न्यायालय के मामले के दौरान प्रार्थना', 'Ask about a devotional sankalp for steadiness and peace of mind during a legal matter.', 'कानूनी मामले के दौरान धैर्य और मन की शांति के लिए भक्ति संकल्प के बारे में पूछें।', 'Court Case Victory', false, 60),
  ('vivah-badha', 'Prayers Regarding Marriage', 'विवाह संबंधी प्रार्थना', 'Ask about worship and a sankalp when facing difficulties related to marriage.', 'विवाह संबंधी कठिनाइयों के समय पूजा और संकल्प के बारे में पूछें।', 'Marriage Obstacles Removal', false, 70),
  ('prem-vivah', 'Love Marriage', 'प्रेम विवाह', 'Discuss your religious requirements concerning love marriage.', 'प्रेम विवाह से संबंधित अपनी धार्मिक आवश्यकता पर चर्चा करें।', null, false, 80),
  ('santan', 'Blessing for a Child', 'संतान की कामना के लिए प्रार्थना', 'Ask about worship services for those seeking blessings for a child.', 'संतान की कामना के लिए पूजा संबंधी जानकारी लें।', null, false, 90),
  ('griha-shanti', 'Family Peace', 'ग्रहक्लेश शांति', 'Enquire about prayers for peace and harmony within the family.', 'परिवार में शांति और सौहार्द के लिए पूजा संबंधी जानकारी प्राप्त करें।', null, false, 100),
  ('rin-mukti', 'Prayers During Financial Difficulties', 'आर्थिक कठिनाइयों के समय प्रार्थना', 'Ask about devotional practices for peace of mind during financial difficulties.', 'आर्थिक कठिनाइयों के समय मन की शांति के लिए भक्ति अभ्यास के बारे में पूछें।', 'Debt Relief', false, 110),
  ('rog-badha', 'Prayers for Comfort During Illness', 'बीमारी के समय सांत्वना की प्रार्थना', 'Ask about devotional prayers for comfort and emotional support during illness.', 'बीमारी के दौरान सांत्वना और मनोबल के लिए भक्ति प्रार्थना के बारे में पूछें।', 'Relief from Illness-Related Obstacles', false, 120),
  ('tantra-badha', 'Prayers About Tantric Concerns', 'तांत्रिक मान्यताओं से जुड़ी चिंताओं के लिए प्रार्थना', 'Ask about devotional practices for peace of mind if you have concerns you associate with tantric beliefs.', 'यदि कोई चिंता तांत्रिक मान्यताओं से जुड़ी है, तो मन की शांति के लिए भक्ति अभ्यास के बारे में पूछें।', 'Relief from Tantrik Obstacles', false, 130),
  ('manokamna', 'Anushthan for a Personal Sankalp', 'व्यक्तिगत संकल्प के लिए अनुष्ठान', 'Ask about a devotional observance centred on your personal intention.', 'अपने व्यक्तिगत संकल्प पर आधारित भक्ति अनुष्ठान के बारे में पूछें।', 'Wish Fulfilment Anushthan', false, 140)
) as seed (id, name_en, name_hi, desc_en, desc_hi, stored_name, pinned, sort_order)
where not exists (select 1 from public.pujas);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.gallery_posts enable row level security;
alter table public.daily_darshan enable row level security;
alter table public.client_reviews enable row level security;
alter table public.havan_bookings enable row level security;
alter table public.pujas enable row level security;

-- Remove every existing policy on these tables (including any created by hand
-- in the dashboard) so only the policies below apply.
do $$
declare pol record;
begin
  for pol in
    select policyname, tablename from pg_policies
    where schemaname = 'public'
      and tablename in ('gallery_posts', 'daily_darshan', 'client_reviews', 'havan_bookings', 'pujas')
  loop
    execute format('drop policy if exists %I on public.%I', pol.policyname, pol.tablename);
  end loop;
end $$;

-- Table privileges
revoke all on public.gallery_posts, public.daily_darshan, public.client_reviews, public.pujas from anon, authenticated;
grant select on public.gallery_posts, public.daily_darshan, public.client_reviews, public.pujas to anon, authenticated;
grant insert, update, delete on public.gallery_posts, public.daily_darshan, public.client_reviews, public.pujas to authenticated;
revoke all on public.havan_bookings from anon, authenticated;

-- Public read
create policy "Public can read gallery" on public.gallery_posts for select to anon, authenticated using (true);
create policy "Public can read darshan" on public.daily_darshan for select to anon, authenticated using (true);
create policy "Public can read reviews" on public.client_reviews for select to anon, authenticated using (true);
create policy "Public can read pujas" on public.pujas for select to anon, authenticated using (true);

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

create policy "Admin inserts pujas" on public.pujas for insert to authenticated with check (public.is_pandit_admin());
create policy "Admin updates pujas" on public.pujas for update to authenticated using (public.is_pandit_admin()) with check (public.is_pandit_admin());
create policy "Admin deletes pujas" on public.pujas for delete to authenticated using (public.is_pandit_admin());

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
--   relrowsecurity = true for all five tables;
--   no rows for havan_bookings in pg_policies.
-- select relname, relrowsecurity from pg_class where relname in ('gallery_posts','daily_darshan','client_reviews','havan_bookings','pujas');
-- select tablename, policyname, roles, cmd from pg_policies where schemaname = 'public' order by tablename;