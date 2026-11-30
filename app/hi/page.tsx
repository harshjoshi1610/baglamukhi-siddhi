import { metaFor } from "../../lib/seo-pages";
import HomeView from "../_views/HomeView";

export const dynamic = "force-dynamic";
export const metadata = metaFor("/", "hi");

export default function HindiHome() {
  return <HomeView lang="hi" />;
}
