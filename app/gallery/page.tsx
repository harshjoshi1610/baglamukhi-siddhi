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
  const [error, setError] = useState<"" | "setup" | "load">("");

  useEffect(() => {
    let active = true;
    async function loadGallery() {
      if (!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY) {
        if (active) { setError("setup"); setLoading(false); }
        return;
      }
      try {
        const { data, error: queryError } = await createClient()
          .from("gallery_posts")
          .select("id,title,description,image_url,created_at")
          .order("created_at", { ascending: false });
        if (!active) return;
        if (queryError) setError("load");
        else setPosts((data ?? []) as GalleryPost[]);
      } catch {
        if (active) setError("load");
      }
      if (active) setLoading(false);
    }
    void loadGallery();
    return () => { active = false; };
  }, []);

  return (
    <div>
      <header className="bg-haldi-muted">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14">
          <h1 className="text-4xl text-kumkum-deep sm:text-5xl">{t.galleryTitle}</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink sm:text-xl">{t.gallerySubtitle}</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-12">
        {loading ? (
          <p className="py-10 text-center text-lg text-ink-soft">{t.galleryLoading}</p>
        ) : error ? (
          <p className="mx-auto max-w-xl rounded-2xl bg-haldi-soft p-6 text-center text-lg">{error === "setup" ? t.gallerySetup : t.galleryError}</p>
        ) : posts.length === 0 ? (
          <div className="mx-auto max-w-xl rounded-2xl border-2 border-dashed border-haldi-deep/60 bg-haldi-soft/60 p-10 text-center">
            <h2 className="text-3xl">{t.galleryEmptyTitle}</h2>
            <p className="mt-2 text-lg text-ink-soft">{t.galleryEmpty}</p>
          </div>
        ) : (
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {posts.map((post) => (
              <figure key={post.id} className="mb-6 break-inside-avoid overflow-hidden rounded-2xl border-2 border-haldi-deep/40 bg-white">
                <a href={post.image_url} target="_blank" rel="noopener noreferrer">
                  <img src={post.image_url} alt={post.title} loading="lazy" className="w-full bg-haldi-soft" />
                </a>
                <figcaption className="p-5">
                  <h2 className="text-2xl">{post.title}</h2>
                  {post.description && <p className="mt-2 whitespace-pre-wrap text-lg leading-relaxed text-ink-soft">{post.description}</p>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}