import { metaFor } from "../../../lib/seo-pages";
import AboutView from "../../_views/AboutView";

export const metadata = metaFor("/about", "hi");

export default function HindiAboutPage() {
  return <AboutView lang="hi" />;
}
