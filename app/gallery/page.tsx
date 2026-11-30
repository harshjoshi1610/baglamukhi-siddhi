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
      const result = await supabase
        .from("gallery_posts")
        .select("id,title,description,image_url")
        .order("created_at", { ascending: false });
      if (result.error) error = "load";
      else posts = result.data ?? [];
    }
  } catch {
    error = "load";
  }

  return <GalleryContent posts={posts} error={error} />;
}
