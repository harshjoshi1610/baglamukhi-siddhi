import MandirView, { mandirMetadata } from "../_views/MandirView";

export const metadata = mandirMetadata("en");

export default function MandirPage() {
  return <MandirView lang="en" />;
}
