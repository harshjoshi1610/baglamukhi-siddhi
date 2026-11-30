"use client";

import Image from "next/image";
import Link from "../components/LocaleLink";
import { HAWAN_PATH } from "../../lib/site";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { isOptimizableGalleryImage } from "../../lib/public-images";

export type GalleryPost = {
  id: string;
  title: string;
  description: string;
  image_url: string;
};

export default function GalleryContent({ posts, error, loading = false }: {
  posts: GalleryPost[];
  error: "setup" | "load" | null;
  loading?: boolean;
}) {
  const { lang } = useLanguage();
  const t = translations[lang];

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
          <p role="status" className="py-10 text-center text-lg text-ink-soft">{t.galleryLoading}</p>
        ) : posts.length === 0 ? (
          <>
            {error ? (
              <p role="status" className="mb-6 rounded-xl bg-haldi-soft p-4">{error === "setup" ? t.gallerySetup : t.galleryError}</p>
            ) : (
              <div className="mb-6">
                <h2 className="text-2xl">{t.galleryEmptyTitle}</h2>
                <p className="mt-2 text-ink-soft">{t.galleryEmpty}</p>
              </div>
            )}
            <figure className="grid items-center gap-6 rounded-2xl border-2 border-haldi-deep/40 bg-white p-5 sm:grid-cols-[12rem_1fr]">
              <Image src="/maa-baglamukhi.webp" alt={t.heroImageAlt} width={736} height={874} sizes="12rem" className="mx-auto h-auto w-full max-w-48 rounded-xl" />
              <figcaption>
                <h2 className="text-2xl">{t.galleryShrineTitle}</h2>
                <p className="mt-2 text-ink-soft">{t.galleryShrineDesc}</p>
                <Link href="/about" className="mt-3 inline-block font-semibold text-kumkum underline">{t.navAbout}</Link>
              </figcaption>
            </figure>
          </>
        ) : (
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {posts.map((post) => (
              <figure key={post.id} className="mb-6 break-inside-avoid overflow-hidden rounded-2xl border-2 border-haldi-deep/40 bg-white">
                <a href={post.image_url} target="_blank" rel="noopener noreferrer" className="relative block aspect-[4/3] bg-haldi-soft">
                  <Image src={post.image_url} alt={post.title.trim() || t.galleryTitle} fill sizes="(min-width: 1152px) 360px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" unoptimized={!isOptimizableGalleryImage(post.image_url)} className="object-contain" />
                </a>
                <figcaption className="p-5">
                  <h2 className="text-2xl">{post.title}</h2>
                  {post.description && <p className="mt-2 whitespace-pre-wrap text-lg leading-relaxed text-ink-soft">{post.description}</p>}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        <Link href={HAWAN_PATH} className="mt-6 inline-block font-semibold text-kumkum underline">{t.hawanDetails}</Link>
      </div>
    </div>
  );
}
