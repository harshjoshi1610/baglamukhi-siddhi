-- Add bilingual captions to Gallery posts without removing or rewriting
-- existing image URLs, storage paths, IDs, or legacy caption columns.
begin;

alter table public.gallery_posts
  add column if not exists title_en text not null default '',
  add column if not exists title_hi text not null default '',
  add column if not exists description_en text not null default '',
  add column if not exists description_hi text not null default '';

-- Preserve existing captions as Hindi originals. English fields are left
-- empty by the backfill; reviewed translations for the three current public
-- posts are added below. Other posts can be translated in the admin dashboard.
update public.gallery_posts
set
  title_hi = case when btrim(title_hi) = '' then title else title_hi end,
  description_hi = case when btrim(description_hi) = '' then description else description_hi end
where btrim(title_hi) = '' or btrim(description_hi) = '';

comment on column public.gallery_posts.title_en is 'English photo title';
comment on column public.gallery_posts.title_hi is 'Hindi photo title; existing legacy title is backfilled here';
comment on column public.gallery_posts.description_en is 'English photo description';
comment on column public.gallery_posts.description_hi is 'Hindi photo description; existing legacy description is backfilled here';

-- Translate the three captions visible in the current public Gallery. The
-- WHERE clauses match exact existing Hindi titles, so unrelated rows are not
-- changed. Original Hindi and legacy fields remain intact.
update public.gallery_posts
set
  title_en = 'Maa Baglamukhi Special Ritual and Hawan Ceremony',
  description_en = 'A sacred hawan ceremony was performed as part of Maa Baglamukhi worship and the tradition of special sadhana. Prayers were offered to Maa Pitambara through mantra recitation, the sacred fire ritual and customary observances. Prayers were offered for the happiness, peace, prosperity and well-being of all devotees. 🙏'
where title = 'माँ बगलामुखी विशेष प्रयोग एवं हवन अनुष्ठान'
  and btrim(title_en) = '';

update public.gallery_posts
set
  title_en = 'Maa Baglamukhi Puja for Devotees’ Prayers and Aspirations',
  description_en = 'A special puja and hawan ceremony was performed with the intention of seeking Maa Baglamukhi’s grace and blessings. Maa Pitambara was worshipped with Vedic mantra recitation and traditional observances. This sacred observance was dedicated to devotees’ prayers and wishes for happiness, prosperity and positivity in life. 🙏 Jai Maa Baglamukhi!'
where title = 'सर्वमनोकामना पूर्ति हेतु माँ बगलामुखी पूजन'
  and btrim(title_en) = '';

update public.gallery_posts
set
  title_en = 'Maa Baglamukhi Puja by Shahnaaz Akhtar Ji',
  description_en = 'A special puja was performed by Shahnaaz Akhtar Ji with devotion and reverence in the sacred presence of Maa Baglamukhi. Maa Pitambara was worshipped in accordance with Vedic traditions. May Maa Baglamukhi continue to bless all devotees. 🙏'
where title = 'शहनाज़ अख्तर जी द्वारा माँ बगलामुखी पूजन'
  and btrim(title_en) = '';

commit;
