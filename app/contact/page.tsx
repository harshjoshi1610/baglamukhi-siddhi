import { loadPujas } from "../../lib/pujas-server";
import ContactContent from "./ContactContent";

// The booking form lists the pujas managed from the dashboard.
export const dynamic = "force-dynamic";

export default async function ContactPage({ searchParams }: {
  searchParams: Promise<{ puja?: string | string[] }>;
}) {
  const [pujas, params] = await Promise.all([loadPujas(), searchParams]);
  const pujaId = Array.isArray(params.puja) ? params.puja[0] : params.puja;
  return <ContactContent pujas={pujas} initialPujaId={pujaId ?? ""} />;
}
