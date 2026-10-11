import { redirect } from "next/navigation";
import { createClient } from "../../../lib/supabase/server";
import PanditDashboard from "./PanditDashboard";

export const metadata = { title: "Pandit Dashboard | Baglamukhi Siddhi" };

export default async function PanditDashboardPage() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    return (
      <main className="mx-auto max-w-2xl px-4 py-16">
        <h1 className="text-2xl font-bold text-[var(--color-maroon)]">Supabase setup required</h1>
        <p className="mt-3">Configure `.env.local`, run `supabase/schema.sql`, and reload the page. See `SETUP-ADMIN.md` for the complete setup instructions.</p>
      </main>
    );
  }

  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/pandit/login");

  const adminEmail = process.env.PANDIT_ADMIN_EMAIL?.toLowerCase();
  if (!adminEmail || user.email?.toLowerCase() !== adminEmail) redirect("/pandit/login?error=not-admin");

  return <PanditDashboard adminEmail={user.email ?? ""} />;
}
