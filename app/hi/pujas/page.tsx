import { metaFor } from "../../../lib/seo-pages";
import PujasPageView from "../../pujas/PujasPageView";

export const dynamic = "force-dynamic";
export const metadata = metaFor("/pujas", "hi");

export default function HindiPujasPage() {
  return <PujasPageView lang="hi" />;
}
