import { Suspense } from "react";
import { pageMetadata } from "../lib/site-url";
import { websiteStructuredData } from "../lib/structured-data";
import { createPublicContentClient } from "../lib/supabase/public-content";
import HeroShrineImage, { type Darshan } from "./components/HeroShrineImage";
import JsonLd from "./components/JsonLd";
import HomeContent from "./HomeContent";

export const dynamic = "force-dynamic";

export const metadata = pageMetadata(
  "/",
  "Puja and Jyotish Services in Nalkheda | Baglamukhi Hawan Guruji",
  "Explore devotional services and Jyotish consultations with independent practitioner Acharya Aashutosh Joshi in Nalkheda, and learn how to plan an enquiry.",
);

async function latestDarshan(): Promise<Darshan | null> {
  try {
    const supabase = createPublicContentClient();
    if (!supabase) return null;
    const { data, error } = await supabase
      .from("daily_darshan")
      .select("image_url,title,caption,darshan_date")
      .order("darshan_date", { ascending: false })
      .order("created_at", { ascending: false })
      .limit(1)
      .maybeSingle();
    return error ? null : data;
  } catch {
    return null;
  }
}

async function DarshanPhoto() {
  return <HeroShrineImage darshan={await latestDarshan()} />;
}

export default function Home() {
  return (
    <>
      <JsonLd data={websiteStructuredData} />
      <HomeContent
        hero={(
          <Suspense fallback={<HeroShrineImage darshan={null} />}>
            <DarshanPhoto />
          </Suspense>
        )}
      />
    </>
  );
}