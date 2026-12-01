import { createPublicContentClient } from "../../lib/supabase/public-content";
import GalleryContent, { type GalleryPost } from "./GalleryContent";

export const dynamic = "force-dynamic";

export default async function Gallery() {
  let posts: GalleryPost[] = [];
  let error: "setup" | "load" | null = null;

  try {
    const supabase = createPublicContentClient();
    if (!supabase) {
      error = "setup";
    } else {
      const bilingual = await supabase
        .from("gallery_posts")
        .select("id,title,description,title_en,title_hi,description_en,description_hi,image_url")
        .order("created_at", { ascending: false });

      if (!bilingual.error) {
        posts = (bilingual.data ?? []) as GalleryPost[];
      } else {
        // Keep the current public gallery working until the additive SQL
        // migration has been applied. Legacy Hindi captions are preserved.
        const legacy = await supabase
          .from("gallery_posts")
          .select("id,title,description,image_url")
          .order("created_at", { ascending: false });
        if (legacy.error) error = "load";
        else posts = (legacy.data ?? []) as GalleryPost[];
      }
    }
  } catch {
    error = "load";
  }

  return <GalleryContent posts={posts} error={error} />;
}
