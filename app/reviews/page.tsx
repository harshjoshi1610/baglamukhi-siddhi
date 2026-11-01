"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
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
  const isHindi = lang === "hi";

  const [reviews, setReviews] = useState<ClientReview[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    async function loadReviews() {
      let supabase;
      try {
        supabase = createClient();
      } catch {
        setFailed(true);
        setLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from("client_reviews")
        .select(
          "id,client_name,puja_name,review_text,image_url,review_date,created_at"
        )
        .order("review_date", { ascending: false })
        .order("created_at", { ascending: false });

      if (!active) return;
      if (error) setFailed(true);
      else setReviews(data ?? []);
      setLoading(false);
    }

    void loadReviews();
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="min-h-[70vh] bg-[var(--color-yellow-light)] px-4 py-14">
      <div className="mx-auto max-w-6xl">
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <h1 className="text-3xl font-bold text-[var(--color-maroon)] md:text-4xl">
            {isHindi ? "भक्तों के अनुभव" : "Client Reviews"}
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-700">
            {isHindi
              ? "माँ बगलामुखी की पूजा और अनुष्ठान के बाद भक्तों द्वारा साझा किए गए अनुभव।"
              : "Experiences shared by devotees after their puja and rituals."}
          </p>
        </header>

        {loading && (
          <p className="py-10 text-center text-gray-600">
            {isHindi ? "अनुभव लोड हो रहे हैं..." : "Loading reviews..."}
          </p>
        )}

        {!loading && failed && (
          <p role="alert" className="py-10 text-center text-red-700">
            {isHindi
              ? "अनुभव लोड नहीं हो सके। कृपया थोड़ी देर बाद फिर कोशिश करें।"
              : "Reviews could not be loaded. Please try again later."}
          </p>
        )}

        {!loading && !failed && reviews.length === 0 && (
          <div className="rounded-xl border border-[var(--color-gold)]/30 bg-white p-8 text-center">
            <p className="text-gray-700">
              {isHindi
                ? "अभी कोई अनुभव उपलब्ध नहीं है।"
                : "No reviews have been published yet."}
            </p>
          </div>
        )}

        {!loading && !failed && reviews.length > 0 && (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article
                key={review.id}
                className="overflow-hidden rounded-xl border border-[var(--color-gold)]/30 bg-white shadow-sm"
              >
                {review.image_url && (
                  <a
                    href={review.image_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      isHindi
                        ? "अनुभव की तस्वीर बड़े आकार में देखें"
                        : "View review image full size"
                    }
                  >
                    <img
                      src={review.image_url}
                      alt={
                        isHindi
                          ? `${review.puja_name} से संबंधित अनुभव`
                          : `Review for ${review.puja_name}`
                      }
                      loading="lazy"
                      className="max-h-80 w-full object-contain"
                    />
                  </a>
                )}

                <div className="p-5">
                  <h2 className="text-lg font-bold text-[var(--color-maroon)]">
                    {review.puja_name}
                  </h2>

                  <p className="mt-1 text-xs text-gray-500">
                    {review.client_name} ·{" "}
                    {new Date(
                      `${review.review_date}T12:00:00`
                    ).toLocaleDateString(
                      isHindi ? "hi-IN" : "en-IN",
                      {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      }
                    )}
                  </p>

                  <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-6 text-gray-700">
                    {review.review_text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}