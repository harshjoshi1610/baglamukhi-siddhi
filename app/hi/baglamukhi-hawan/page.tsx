import { HAWAN_PATH } from "../../../lib/site";
import { metaFor } from "../../../lib/seo-pages";
import HawanView from "../../_views/HawanView";

export const metadata = metaFor(HAWAN_PATH, "hi");

export default function HindiHawanPage() {
  return <HawanView lang="hi" />;
}
