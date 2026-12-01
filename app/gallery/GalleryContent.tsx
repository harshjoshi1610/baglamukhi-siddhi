"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "../components/LocaleLink";
import { HAWAN_PATH } from "../../lib/site";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { isOptimizableGalleryImage } from "../../lib/public-images";

export type GalleryPost = {
  id: string;
  title: string;
  description: string;
  title_en?: string | null;
  title_hi?: string | null;
  description_en?: string | null;
  description_hi?: string | null;
  image_url: string;
};

function GalleryPhoto({ post, alt, viewLabel }: { post: GalleryPost; alt: string; viewLabel: string }) {
  const [aspectRatio, setAspectRatio] = useState(4 / 5);

  return (
    <a
      href={post.image_url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${viewLabel}: ${alt}`}
      className="group relative block overflow-hidden bg-[#241b18] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-kumkum"
      style={{ aspectRatio }}
    >
      <Image
        src={post.image_url}
        alt={alt}
        fill
        sizes="(min-width: 1152px) 360px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
        unoptimized={!isOptimizableGalleryImage(post.image_url)}
        onLoad={(event) => {
          const image = event.currentTarget;
          if (image.naturalWidth > 0 && image.naturalHeight > 0) {
            const ratio = image.naturalWidth / image.naturalHeight;
            // Keep natural portrait/landscape proportions without cropping.
            setAspectRatio(Math.min(1.35, Math.max(0.62, ratio)));
          }
        }}
        className="object-contain transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/65 px-3 py-1.5 text-xs font-semibold text-white opacity-90 shadow-sm">
        {viewLabel}
      </span>
    </a>
  );
}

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
            <figure className="grid items-center gap-6 rounded-2xl border-2 border-haldi-deep/40 bg-white p-5 shadow-sm sm:grid-cols-[12rem_1fr]">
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
            {posts.map((post) => {
              const title = (lang === "hi" ? post.title_hi : post.title_en)?.trim() || post.title_hi?.trim() || post.title;
              // Keep each locale's description in its own language. Hindi may
              // fall back to the legacy Hindi caption; English never shows Hindi.
              const description = lang === "hi"
                ? post.description_hi?.trim() || post.description?.trim()
                : post.description_en?.trim();
              return (
                <figure key={post.id} className="mb-7 break-inside-avoid overflow-hidden rounded-2xl border border-haldi-deep/35 bg-white shadow-sm transition-shadow duration-200 hover:shadow-lg">
                  <GalleryPhoto post={post} alt={title || t.galleryTitle} viewLabel={t.galleryViewFull} />
                  <figcaption className="border-t border-haldi-deep/15 p-5 sm:p-6">
                    <h2 className="text-xl font-semibold leading-snug text-kumkum-deep sm:text-2xl">{title}</h2>
                    {description && <p className="mt-3 whitespace-pre-wrap text-base leading-relaxed text-ink-soft">{description}</p>}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        )}
        <Link href={HAWAN_PATH} className="mt-6 inline-block font-semibold text-kumkum underline">{t.hawanDetails}</Link>
      </div>
    </div>
  );
}
