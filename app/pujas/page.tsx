import { metaFor } from "../../lib/seo-pages";
import { loadPujas } from "../../lib/pujas-server";
import PujasContent from "./PujasContent";

// Keep page-specific English metadata aligned with the Hindi /hi/pujas route.
export const metadata = metaFor("/pujas", "en");

// Pujas are managed from the dashboard, so always show the latest list.
export const dynamic = "force-dynamic";

export default async function PujasPage() {
  return <PujasContent pujas={await loadPujas()} />;
}
