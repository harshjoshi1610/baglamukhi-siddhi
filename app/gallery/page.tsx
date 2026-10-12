"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { createClient } from "../../lib/supabase/client";

type GalleryPost = {
  id: string;
  title: string;
  description: string;
  image_url: string;
  created_at: string;
};

export default function Gallery() {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [posts, setPosts] = useState<GalleryPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function loadGallery() {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
      if (!url || !key) {
        if (active) { setError("Gallery setup is pending. Please check back soon."); setLoading(false); }
        return;
      }
      const supabase = createClient();
      const { data, error: queryError } = await supabase
        .from("gallery_posts")
        .select("id,title,description,image_url,created_at")
        .order("created_at", { ascending: false });
      if (!active) return;
      if (queryError) setError("Unable to load the gallery. Please try again shortly.");
      else setPosts((data ?? []) as GalleryPost[]);
      setLoading(false);
    }
    void loadGallery();
    return () => { active = false; };
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="mb-4 text-center text-3xl font-bold text-[var(--color-maroon)] md:text-4xl">{t.galleryTitle}</h1>
      <p className="mx-auto mb-10 max-w-xl text-center text-sm opacity-80">{t.gallerySubtitle}</p>
      {loading ? <p className="py-10 text-center text-sm text-gray-600">Loading gallery...</p> : error ? <p className="mx-auto max-w-xl rounded-lg bg-[var(--color-cream)] p-5 text-center text-sm text-gray-700">{error}</p> : posts.length === 0 ? <div className="mx-auto max-w-xl rounded-xl border border-dashed border-[var(--color-gold)]/50 bg-[var(--color-cream)] p-8 text-center"><h2 className="text-lg font-semibold text-[var(--color-maroon)]">{lang === "hi" ? "Photos will be available soon" : "Photos coming soon"}</h2><p className="mt-2 text-sm opacity-75">{lang === "hi" ? "Photos published by the temple administrator will appear here." : "Photos and descriptions published by the pandit will appear here."}</p></div> : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => <article key={post.id} className="overflow-hidden rounded-xl border border-[var(--color-gold)]/30 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
            <img src={post.image_url} alt={post.title} loading="lazy" className="h-64 w-full object-contain bg-white" />
            <div className="p-5"><h2 className="text-lg font-bold text-[var(--color-maroon)]">{post.title}</h2>{post.description && <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-gray-700">{post.description}</p>}<p className="mt-4 text-xs text-gray-500">{new Date(post.created_at).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "short", year: "numeric" })}</p></div>
          </article>)}
        </div>
      )}
    </div>
  );
}
