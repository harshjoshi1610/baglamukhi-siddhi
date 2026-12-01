import { metaFor } from "../../lib/seo-pages";
import PujasPageView from "./PujasPageView";

// Pujas are managed from the dashboard, so always show the latest list and schema.
export const metadata = metaFor("/pujas", "en");
export const dynamic = "force-dynamic";

export default function PujasPage() {
  return <PujasPageView lang="en" />;
}
