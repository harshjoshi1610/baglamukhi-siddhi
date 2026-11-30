import DarshanView, { darshanMetadata } from "../../_views/DarshanView";

// A new darshan is shared every day, so always show the latest.
export const dynamic = "force-dynamic";
export const metadata = darshanMetadata("hi");

export default function HindiDarshanPage() {
  return <DarshanView lang="hi" />;
}
