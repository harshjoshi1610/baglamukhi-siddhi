"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { isOptimizableGalleryImage } from "../../lib/public-images";
import { formatIndianDate } from "../../lib/dates";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

export type Darshan = {
  image_url: string;
  title: string;
  caption?: string | null;
  darshan_date: string;
};

export default function HeroShrineImage({ darshan }: { darshan: Darshan | null }) {
  const { lang } = useLanguage();
  const t = translations[lang];
  const [expanded, setExpanded] = useState(false);
  const [cutOff, setCutOff] = useState(false);
  const captionRef = useRef<HTMLParagraphElement>(null);

  const caption = darshan?.caption?.trim() ?? "";

  // Show "Read more" only when the shortened caption is actually cut off
  // (2 lines on phones, 3 on larger screens). Re-checked when the size changes.
  useEffect(() => {
    const el = captionRef.current;
    if (!el || expanded) return;
    const check = () => setCutOff(el.scrollHeight > el.clientHeight + 1);
    check();
    const observer = new ResizeObserver(check);
    observer.observe(el);
    return () => observer.disconnect();
  }, [caption, expanded, lang]);

  return (
    <div>
      <div className="mandir-arch relative aspect-[4/5]">
        <Image
          src={darshan?.image_url || "/maa-baglamukhi.webp"}
          alt={darshan?.title || t.heroImageAlt}
          fill
          loading="eager"
          fetchPriority="high"
          quality={55}
          unoptimized={Boolean(darshan?.image_url && !isOptimizableGalleryImage(darshan.image_url))}
          sizes="(min-width: 768px) 24rem, (min-width: 640px) 20rem, 17rem"
          className="object-cover object-[50%_30%]"
        />
      </div>
      {darshan && (
        <div className="mt-3 text-center">
          <p className="font-display text-lg text-kumkum-deep">
            {t.darshanTitle} · {formatIndianDate(darshan.darshan_date, lang)}
          </p>
          {caption && (
            <>
              <div className="toran mx-auto mt-2 w-16" aria-hidden="true" />
              <p
                ref={captionRef}
                id="darshan-caption"
                className={`mt-2 whitespace-pre-line break-words text-base leading-relaxed text-ink-soft ${expanded ? "" : "line-clamp-2 md:line-clamp-3"}`}
              >
                {caption}
              </p>
              {(cutOff || expanded) && (
                <button
                  type="button"
                  aria-expanded={expanded}
                  aria-controls="darshan-caption"
                  onClick={() => setExpanded((open) => !open)}
                  className="mt-1 min-h-11 px-2 text-base font-semibold text-kumkum underline decoration-haldi-deep decoration-2 underline-offset-4 hover:decoration-kumkum"
                >
                  {expanded ? t.showLess : t.readMore}
                </button>
              )}
            </>
          )}
        </div>
      )}
    </div>
  );
}
