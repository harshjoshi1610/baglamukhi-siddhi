import { createPublicContentClient } from "../../lib/supabase/public-content";
import ReviewsContent, { type ClientReview } from "./ReviewsContent";

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  let reviews: ClientReview[] = [];
  let failed: boolean = false;

  try {
    const supabase = createPublicContentClient();
    if (!supabase) {
      failed = true;
    } else {
      const result = await supabase
        .from("client_reviews")
        .select("id,client_name,puja_name,review_text,image_url,review_date")
        .order("review_date", { ascending: false })
        .order("created_at", { ascending: false });
      if (result.error) failed = true;
      else reviews = result.data ?? [];
    }
  } catch {
    failed = true;
  }

  return <ReviewsContent reviews={reviews} failed={failed} />;
}
