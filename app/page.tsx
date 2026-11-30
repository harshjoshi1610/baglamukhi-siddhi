import { metaFor } from "../lib/seo-pages";
import HomeView from "./_views/HomeView";

export const dynamic = "force-dynamic";
export const metadata = metaFor("/", "en");

export default function Home() {
  return <HomeView lang="en" />;
}
