"use client";

import Image from "next/image";
import Link from "../components/LocaleLink";
import { HAWAN_PATH } from "../../lib/site";
import { formatIndianDate } from "../../lib/dates";
import { Quote } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { isOptimizableGalleryImage } from "../../lib/public-images";

export type ClientReview = {
  id: string;
  client_name: string;
  puja_name: string;
  review_text: string;
  image_url: string | null;
  review_date: string;
};

export default function ReviewsContent({ reviews, failed, loading = false }: {
  reviews: ClientReview[];
  failed: boolean;
  loading?: boolean;
}) {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div>
      <header className="bg-haldi-muted">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14">
          <h1 className="text-4xl text-kumkum-deep sm:text-5xl">{t.reviewsTitle}</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink sm:text-xl">{t.reviewsSubtitle}</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-12">

        {loading ? (
          <p role="status" className="py-10 text-center text-lg text-ink-soft">{t.reviewsLoading}</p>
        ) : reviews.length === 0 ? (
          <>
            <p role="status" className="mb-6 rounded-xl bg-haldi-soft p-4">{failed ? t.reviewsError : t.reviewsEmpty}</p>
            <section className="rounded-2xl border-2 border-haldi-deep/40 bg-white p-6">
              <h2 className="text-2xl">{t.reviewsGuideTitle}</h2>
              <p className="mt-2 max-w-2xl text-ink-soft">{t.reviewsGuideDesc}</p>
              <Link href="/contact" className="mt-3 inline-block font-semibold text-kumkum underline">{t.navContact}</Link>
            </section>
          </>
        ) : (
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {reviews.map((review) => (
              <article key={review.id} className="mb-6 break-inside-avoid overflow-hidden rounded-2xl border-2 border-haldi-deep/40 bg-white">
                {review.image_url && (
                  <a href={review.image_url} target="_blank" rel="noopener noreferrer" className="relative block aspect-[4/3] bg-haldi-soft" aria-label={t.reviewsImageView}>
                    <Image
                      src={review.image_url}
                      alt={lang === "hi" ? `${review.puja_name} पर भक्त के अनुभव की तस्वीर` : `Image accompanying a devotee’s review of ${review.puja_name}`}
                      fill
                      sizes="(min-width: 1152px) 360px, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      unoptimized={!isOptimizableGalleryImage(review.image_url)}
                      className="object-contain"
                    />
                  </a>
                )}
                <div className="p-6">
                  <Quote size={28} className="text-haldi-deep" aria-hidden="true" />
                  <p className="mt-2 whitespace-pre-wrap break-words text-lg leading-relaxed">{review.review_text}</p>
                  <p className="mt-4 font-display text-xl text-kumkum">{review.client_name}</p>
                  <p className="text-base text-ink-soft">
                    {review.puja_name},{" "}
                    <time dateTime={review.review_date}>{formatIndianDate(review.review_date, lang)}</time>
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
        <Link href={HAWAN_PATH} className="mt-6 inline-block font-semibold text-kumkum underline">{t.hawanDetails}</Link>
      </div>
    </div>
  );
}
