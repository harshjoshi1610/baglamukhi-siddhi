"use client";

import Image from "next/image";
import { isOptimizableGalleryImage } from "../../lib/public-images";
import { formatIndianDate } from "../../lib/dates";
import { useLanguage } from "../context/LanguageContext";
import { translations } from "../data/translations";

export type Darshan = {
  image_url: string;
  title: string;
  darshan_date: string;
};

export default function HeroShrineImage({ darshan }: { darshan: Darshan | null }) {
  const { lang } = useLanguage();
  const t = translations[lang];

  return (
    <div>
      <div className="mandir-arch relative aspect-[4/5]">
        <Image
          src={darshan?.image_url || "/maa-baglamukhi.webp"}
          alt={darshan?.title || t.heroImageAlt}
          fill
          loading="eager"
          fetchPriority="high"
          unoptimized={Boolean(darshan?.image_url && !isOptimizableGalleryImage(darshan.image_url))}
          sizes="(min-width: 768px) 24rem, (min-width: 640px) 20rem, 17rem"
          className="object-cover object-[50%_30%]"
        />
      </div>
      {darshan && (
        <p className="mt-3 text-center font-display text-lg text-kumkum-deep">
          {t.darshanTitle} · {formatIndianDate(darshan.darshan_date, lang)}
        </p>
      )}
    </div>
  );
}
