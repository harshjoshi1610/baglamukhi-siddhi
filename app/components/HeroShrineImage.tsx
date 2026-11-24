"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";
import { createClient } from "../../lib/supabase/client";

type Darshan = {
  image_url: string;
  title: string;
  darshan_date: string;
};

/**
 * The hero's shrine-arch photo. Shows today's (or the most recent) Daily
 * Darshan photo from the dashboard when one exists; otherwise falls back to
 * the default temple photo, so the hero never looks empty or broken.
 */
export default function HeroShrineImage({ alt }: { alt: string }) {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [darshan, setDarshan] = useState<Darshan | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const { data, error } = await createClient()
          .from("daily_darshan")
          .select("image_url,title,darshan_date")
          .order("darshan_date", { ascending: false })
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();
        if (active && !error && data) setDarshan(data as Darshan);
      } catch {
        // Supabase not configured or offline: keep showing the default photo.
      }
    }

    void load();
    return () => {
      active = false;
    };
  }, []);

  const formattedDate = darshan
    ? new Date(`${darshan.darshan_date}T12:00:00`).toLocaleDateString(lang === "hi" ? "hi-IN" : "en-IN", {
        day: "numeric",
        month: "long",
      })
    : "";

  return (
    <div>
      <div className="mandir-arch aspect-[4/5]">
        {darshan ? (
          // Daily darshan photos are uploaded from the dashboard at varying sizes, so a plain img tag.
          <img src={darshan.image_url} alt={darshan.title || alt} className="h-full w-full object-cover" />
        ) : (
          <Image
            src="/maa-baglamukhi.webp"
            alt={alt}
            width={736}
            height={874}
            priority
            sizes="(min-width: 768px) 24rem, 17rem"
            className="h-full w-full object-cover object-[50%_30%]"
          />
        )}
      </div>
      {darshan && (
        <p className="mt-3 text-center font-display text-lg text-kumkum-deep">
          {t.darshanTitle} · {formattedDate}
        </p>
      )}
    </div>
  );
}