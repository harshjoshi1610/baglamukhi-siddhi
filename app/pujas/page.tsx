import { loadPujas } from "../../lib/pujas-server";
import PujasContent from "./PujasContent";

// Pujas are managed from the dashboard, so always show the latest list.
export const dynamic = "force-dynamic";

export default async function PujasPage() {
  return <PujasContent pujas={await loadPujas()} />;
}