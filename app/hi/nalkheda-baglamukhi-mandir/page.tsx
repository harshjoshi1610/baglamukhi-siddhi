import MandirView, { mandirMetadata } from "../../_views/MandirView";

export const metadata = mandirMetadata("hi");

export default function HindiMandirPage() {
  return <MandirView lang="hi" />;
}
