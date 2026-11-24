"use client";

import { useEffect, useState } from "react";
import { Quote } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { createClient } from "../../lib/supabase/client";

type ClientReview = {
  id: string;
  client_name: string;
  puja_name: string;
  review_text: string;
  image_url: string | null;
  review_date: string;
  created_at: string;
};

export default function ReviewsPage() {
  const { lang } = useLanguage();
  const t = translations[lang];

  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    async function loadReviews() {
      try {
        const { data, error } = await createClient()
          .from("client_reviews")
          .select("id,client_name,puja_name,review_text,image_url,review_date,created_at")
          .order("review_date", { ascending: false })
          .order("created_at", { ascending: false });
        if (!active) return;
        if (error) setFailed(true);
        else setReviews(data ?? []);
      } catch {
        if (active) setFailed(true);
      }
      if (active) setLoading(false);
    }
    void loadReviews();
    return () => { active = false; };
  }, []);

  return (
    <div>
      <header className="bg-haldi-muted">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:py-14">
          <h1 className="text-4xl text-kumkum-deep sm:text-5xl">{t.reviewsTitle}</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink sm:text-xl">{t.reviewsSubtitle}</p>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-4 py-12">
        {loading && <p className="py-10 text-center text-lg text-ink-soft">{t.reviewsLoading}</p>}

        {!loading && failed && (
          <p role="alert" className="mx-auto max-w-xl rounded-2xl bg-haldi-soft p-6 text-center text-lg">{t.reviewsError}</p>
        )}

        {!loading && !failed && reviews.length === 0 && (
          <p className="mx-auto max-w-xl rounded-2xl border-2 border-dashed border-haldi-deep/60 bg-haldi-soft/60 p-10 text-center text-lg">{t.reviewsEmpty}</p>
        )}

        {!loading && !failed && reviews.length > 0 && (
          <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
            {reviews.map((review) => (
              <article key={review.id} className="mb-6 break-inside-avoid overflow-hidden rounded-2xl border-2 border-haldi-deep/40 bg-white">
                {review.image_url && (
                  <a href={review.image_url} target="_blank" rel="noopener noreferrer" aria-label={t.reviewsImageView}>
                    <img
                      src={review.image_url}
                      alt={lang === "hi" ? `${review.puja_name} से संबंधित अनुभव` : `Review for ${review.puja_name}`}
                      loading="lazy"
                      className="max-h-96 w-full bg-haldi-soft object-contain"
                    />
                  </a>
                )}
                <div className="p-6">
                  <Quote size={28} className="text-haldi-deep" aria-hidden="true" />
                  <p className="mt-2 whitespace-pre-wrap break-words text-lg leading-relaxed">{review.review_text}</p>
                  <p className="mt-4 font-display text-xl text-kumkum">{review.client_name}</p>
                  <p className="text-base text-ink-soft">
                    {review.puja_name},{" "}
                    {new Date(`${review.review_date}T12:00:00`).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", { day: "numeric", month: "long", year: "numeric" })}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}