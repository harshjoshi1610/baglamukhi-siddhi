
"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "../../../lib/supabase/client";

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

      const { data, error: authError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (authError || !data.user) {
        setError("Sign-in failed. Check your email address and password.");
        return;
      }

      const adminEmail = process.env.NEXT_PUBLIC_PANDIT_ADMIN_EMAIL;

      if (
        adminEmail &&
        data.user.email?.toLowerCase() !== adminEmail.toLowerCase()
      ) {
        await supabase.auth.signOut();
        setError("This account is not authorized to access the Pandit Dashboard.");
        return;
      }

      router.replace("/pandit/dashboard");
      router.refresh();
    }catch (err) {
  console.error("Pandit login error:", err);

  setError(
    err instanceof Error
      ? `Login error: ${err.message}`
      : "An unexpected login error occurred."
  );
}  finally {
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
      const supabase = createClient();

      const { error: resetError } =
        await supabase.auth.resetPasswordForEmail(email.trim(), {
          redirectTo: `${window.location.origin}/auth/reset-password`,
        });

      if (resetError) {
        setError(resetError.message);
      } else {
        setMessage(
          "Password reset instructions have been sent. Check your inbox and spam folder."
        );
      }
    } catch {
      setError("Unable to send the password reset email. Please try again.");
    } finally {
      setResetLoading(false);
    }
  }

  return (
    <div className="min-h-[70vh] temple-gradient px-4 py-14 flex items-center justify-center">
      <div className="w-full max-w-md rounded-2xl border border-[var(--color-gold)]/40 bg-white p-7 shadow-xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-maroon)] text-2xl text-white">
          ॐ
        </div>

        <h1 className="text-center text-2xl font-bold text-[var(--color-maroon)]">
          Pandit Admin Login
        </h1>

        <p className="mt-2 mb-6 text-center text-sm text-gray-600">
          Publish temple photos and event details to the public gallery.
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
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20"
              placeholder="Admin email"
            />
          </label>

          <label className="block text-sm font-semibold">
            Password
            <input
              autoComplete="current-password"
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-[var(--color-gold)] focus:ring-2 focus:ring-[var(--color-gold)]/20"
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
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
              {error}
            </p>
          )}

          {message && (
            <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
              {message}
            </p>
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
          The administrator account is created in the Supabase dashboard. Public
          registration is disabled.
        </p>

        <p className="mt-4 text-center text-sm">
          <Link
            href="/gallery"
            className="font-semibold text-[var(--color-maroon)] underline"
          >
            Back to public gallery
          </Link>
        </p>
      </div>
    </div>
  );
}
