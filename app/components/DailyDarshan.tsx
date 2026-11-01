"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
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
  const t = translations[lang];
  const [darshan, setDarshan] = useState<Darshan | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        // Always show the most recent darshan with its date, so a missed day
        // does not leave the homepage empty.
        const { data, error } = await createClient()
          .from("daily_darshan")
          .select("id,title,caption,image_url,darshan_date,created_at")
          .order("darshan_date", { ascending: false })
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();
        if (active && !error) setDarshan(data as Darshan | null);
      } catch {
        // Supabase not configured or offline: show the empty state.
      }
      if (active) setLoading(false);
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  const formattedDate = darshan
    ? new Date(`${darshan.darshan_date}T12:00:00`).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <section id="aaj-ke-darshan" className="bg-kumkum-deep text-page">
      <div className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-center text-3xl text-haldi sm:text-4xl">{t.darshanTitle}</h2>
        <p className="mt-2 text-center text-lg text-page/85">{t.darshanSubtitle}</p>

        {loading ? (
          <p className="py-12 text-center text-lg text-page/80">{t.darshanLoading}</p>
        ) : !darshan ? (
          <div className="mx-auto mt-10 max-w-2xl rounded-2xl border-2 border-dashed border-haldi/50 p-8 text-center">
            <p className="font-display text-2xl text-haldi">{t.darshanEmptyTitle}</p>
            <p className="mt-2 text-lg text-page/85">{t.darshanEmpty}</p>
          </div>
        ) : (
          <article className="mx-auto mt-10 grid max-w-4xl items-center gap-8 md:grid-cols-[minmax(0,22rem)_1fr]">
            <a href={darshan.image_url} target="_blank" rel="noopener noreferrer" className="mx-auto block w-full max-w-xs md:max-w-none">
              <div className="mandir-arch aspect-[4/5]">
                <img src={darshan.image_url} alt={darshan.title} className="h-full w-full object-cover" />
              </div>
            </a>
            <div className="text-center md:text-left">
              <p className="text-lg font-semibold text-haldi">{formattedDate}</p>
              <h3 className="mt-2 break-words text-3xl text-page">{darshan.title}</h3>
              {darshan.caption && (
                <p className="mt-4 whitespace-pre-wrap break-words text-lg leading-relaxed text-page/90">{darshan.caption}</p>
              )}
              <p className="mt-6 font-display text-2xl text-haldi">{t.darshanBlessing}</p>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}