"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../../lib/supabase/client";

export default function ResetPasswordPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (password.length < 12) {
      setError("Password must be at least 12 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();
      const { data, error: sessionError } = await supabase.auth.getSession();

      if (sessionError || !data.session) {
        setError(
          "Reset link is invalid or expired. Please request a new password reset email."
        );
        return;
      }

      const { error: updateError } = await supabase.auth.updateUser({
        password,
      });

      if (updateError) {
        setError(
          updateError.message.toLowerCase().includes("weak") || updateError.message.toLowerCase().includes("pwned")
            ? "This password is too weak or has appeared in a data breach. Please choose a different one."
            : "The password could not be updated. Please request a new reset link."
        );
        return;
      }

      // Sign out so the new password must be used to log in.
      await supabase.auth.signOut();

      setMessage("Password updated successfully. Redirecting to login...");
      setTimeout(() => router.push("/pandit/login"), 1500);
    } catch {
      setError("Something went wrong. Please request a new reset link.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-dvh items-center justify-center bg-haldi-soft px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-[var(--color-gold)]/40 bg-white p-8 shadow-xl">
        <div className="mb-5 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-kumkum text-2xl text-white">
            ॐ
          </div>
          <h1 className="text-2xl text-kumkum">
            Set New Password
          </h1>
          <p className="mt-2 text-sm text-gray-600">
            Create a new password for the Pandit Admin account.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="password" className="mb-1 block font-semibold">
              New password
            </label>
            <input
              id="password"
              type="password"
              autoComplete="new-password"
              minLength={12}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-3 outline-none focus:border-kumkum"
              placeholder="At least 12 characters"
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="mb-1 block font-semibold">
              Confirm new password
            </label>
            <input
              id="confirmPassword"
              type="password"
              autoComplete="new-password"
              minLength={12}
              required
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-3 outline-none focus:border-kumkum"
              placeholder="Enter the password again"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-800">
              {error}
            </p>
          )}

          {message && (
            <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-800">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-kumkum px-4 py-3 font-semibold text-white hover:bg-kumkum-deep disabled:opacity-60"
          >
            {loading ? "Updating..." : "Update password"}
          </button>
        </form>
      </section>
    </main>
  );
}