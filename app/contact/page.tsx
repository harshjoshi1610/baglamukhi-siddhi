import { loadPujas } from "../../lib/pujas-server";
import ContactContent from "./ContactContent";

// The booking form lists the pujas managed from the dashboard.
export const dynamic = "force-dynamic";

export default async function ContactPage() {
  return <ContactContent pujas={await loadPujas()} />;
}