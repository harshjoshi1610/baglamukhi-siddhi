"use client";

import { FormEvent, Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { createClient } from "../../../lib/supabase/client";

const NOT_ADMIN_MESSAGE = "This account is not authorized to access the Pandit Dashboard.";

// The dashboard sends non-admin accounts back here with ?error=not-admin.
// Sign them out so they are not left half signed-in.
function NotAdminNotice({ onNotice }: { onNotice: (message: string) => void }) {
  const notAdmin = useSearchParams().get("error") === "not-admin";

  useEffect(() => {
    if (!notAdmin) return;
    let active = true;
    (async () => {
      try {
        await createClient().auth.signOut();
      } catch {
        // Ignore: the message is still shown.
      }
      if (active) onNotice(NOT_ADMIN_MESSAGE);
    })();
    return () => {
      active = false;
    };
  }, [notAdmin, onNotice]);

  return null;
}

export default function PanditLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const supabase = createClient();
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError || !data.user) {
        setError("Sign-in failed. Check your email address and password.");
        return;
      }

      // The server checks whether this account is the admin and redirects
      // back here with ?error=not-admin if it is not.
      router.replace("/pandit/dashboard");
      router.refresh();
    } catch {
      setError("Sign-in is unavailable right now. Please try again in a few minutes.");
    } finally {
      setLoading(false);
    }
  }

  async function handleForgotPassword() {
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Enter your admin email address first.");
      return;
    }

    setResetLoading(true);
    try {
      await createClient().auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/reset-password`,
      });
    } catch {
      // Same message either way, so the form does not reveal which emails exist.
    } finally {
      setResetLoading(false);
      setMessage("If this email belongs to the admin account, a password reset link has been sent. Check your inbox and spam folder.");
    }
  }

  return (
    <div className="min-h-[70vh] temple-gradient px-4 py-14 flex items-center justify-center">
      <Suspense fallback={null}>
        <NotAdminNotice onNotice={setError} />
      </Suspense>

      <div className="w-full max-w-md rounded-2xl border border-[var(--color-gold)]/40 bg-white p-7 shadow-xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-maroon)] text-2xl text-white">
          ॐ
        </div>

        <h1 className="text-center text-2xl font-bold text-[var(--color-maroon)]">Pandit Admin Login</h1>
        <p className="mt-2 mb-6 text-center text-sm text-gray-600">
          Manage inquiries, gallery photos, daily darshan and reviews.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block text-sm font-semibold">
            Admin email
            <input
              autoComplete="username"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-base outline-none focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20"
              placeholder="Admin email"
            />
          </label>

          <label className="block text-sm font-semibold">
            Password
            <input
              autoComplete="current-password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 text-base outline-none focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20"
              placeholder="Your password"
            />
          </label>

          <div className="text-right">
            <button
              type="button"
              onClick={handleForgotPassword}
              disabled={resetLoading}
              className="text-sm font-semibold text-[var(--color-maroon)] underline disabled:opacity-60"
            >
              {resetLoading ? "Sending email..." : "Forgot password?"}
            </button>
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>
          )}
          {message && (
            <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-700">{message}</p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-[var(--color-maroon)] px-4 py-3 font-semibold text-white transition hover:bg-[var(--color-maroon-dark)] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Logging in..." : "Login securely"}
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-gray-500">
          The administrator account is created in the Supabase dashboard. Public registration is disabled.
        </p>
        <p className="mt-4 text-center text-sm">
          <Link href="/" className="font-semibold text-[var(--color-maroon)] underline">Back to website</Link>
        </p>
      </div>
    </div>
  );
}