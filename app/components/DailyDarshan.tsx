"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { createClient } from "../../lib/supabase/client";

type Darshan = {
  id: string;
  title: string;
  caption: string;
  image_url: string;
  darshan_date: string;
  created_at: string;
};

export default function DailyDarshan() {
  const { lang } = useLanguage();
  const isHindi = lang === "hi";

  const [darshan, setDarshan] = useState<Darshan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      if (!url || !key) {
        setLoading(false);
        return;
      }

      // Always show the most recent darshan with its date, so a missed day
      // does not leave the homepage empty.
      const { data, error } = await createClient()
        .from("daily_darshan")
        .select("id,title,caption,image_url,darshan_date,created_at")
        .order("darshan_date", { ascending: false })
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (active && !error) {
        setDarshan(data as Darshan | null);
      }

      if (active) {
        setLoading(false);
      }
    }

    void load();

    return () => {
      active = false;
    };
  }, []);

  const formattedDate = darshan
    ? new Date(
        `${darshan.darshan_date}T12:00:00`
      ).toLocaleDateString(isHindi ? "hi-IN" : "en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
        timeZone: "Asia/Kolkata",
      })
    : "";

  return (
    <section
      id="aaj-ke-darshan"
      className="border-y border-[var(--color-gold)]/30 bg-[var(--color-cream)] px-4 py-12 sm:py-14"
    >
      <div className="mx-auto max-w-5xl">
        {/* Section Heading */}
        <div className="mb-7 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[var(--color-gold)]">
            {isHindi ? "दैनिक दर्शन" : "Daily Blessings"}
          </p>

          <h2 className="text-2xl font-bold text-[var(--color-maroon)] sm:text-3xl">
            {isHindi
              ? "आज के दर्शन"
              : "Daily Darshan"}
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            {isHindi
              ? "माँ बगलामुखी के नित्य दर्शन"
              : "Daily darshan of Maa Baglamukhi"}
          </p>
        </div>

        {/* Loading State */}
        {loading ? (
          <p className="py-8 text-center text-sm text-gray-600">
            {isHindi
              ? "आज के दर्शन लोड हो रहे हैं..."
              : "Loading today's darshan..."}
          </p>
        ) : !darshan ? (
          /* Empty State */
          <div className="mx-auto max-w-2xl rounded-xl border border-dashed border-[var(--color-gold)]/50 bg-white p-8 text-center">
            <p className="font-semibold text-[var(--color-maroon)]">
              {isHindi
                ? "आज के दर्शन जल्द ही यहाँ उपलब्ध होंगे।"
                : "Today's darshan will be available here soon."}
            </p>

            <p className="mt-2 text-sm text-gray-600">
              {isHindi
                ? "पंडित जी द्वारा दर्शन अपडेट करते ही यहाँ दिखाई देंगे।"
                : "The latest darshan will appear here once Pandit Ji publishes an update."}
            </p>
          </div>
        ) : (
          /* Darshan Card */
          <article className="mx-auto grid w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--color-gold)]/40 bg-white shadow-md md:grid-cols-2">
            {/* Darshan Image */}
            <div className="w-full overflow-hidden bg-white">
              <img
                src={darshan.image_url}
                loading="eager"
                alt={darshan.title}
                className="h-64 w-full object-contain sm:h-72 md:h-80"
              />
            </div>

            {/* Darshan Details */}
            <div className="flex flex-col justify-center p-5 sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-gold)]">
                {formattedDate}
              </p>

              <h3 className="mt-2 break-words text-xl font-bold text-[var(--color-maroon)] sm:text-2xl">
                {darshan.title}
              </h3>

              {darshan.caption && (
                <p className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-gray-700">
                  {darshan.caption}
                </p>
              )}

              <p className="mt-5 text-sm font-semibold text-[var(--color-maroon)]">
                {isHindi
                  ? "जय माँ बगलामुखी 🙏"
                  : "Victory to Maa Baglamukhi 🙏"}
              </p>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}