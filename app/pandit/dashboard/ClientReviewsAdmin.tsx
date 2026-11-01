"use client";

import { ChangeEvent, FormEvent, useCallback, useEffect, useState } from "react";
import { createClient } from "../../../lib/supabase/client";

type Review = {
  id: string;
  client_name: string;
  puja_name: string;
  review_text: string;
  image_url: string | null;
  storage_path: string | null;
  review_date: string;
  created_at: string;
};

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const BUCKET = "gallery";

/** Today's date in India (toISOString would give yesterday before 5:30 AM IST). */
function todayInIndia(): string {
  const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());
  const p = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${p.year}-${p.month}-${p.day}`;
}

async function fetchReviews() {
  const { data, error } = await createClient()
    .from("client_reviews")
    .select("id,client_name,puja_name,review_text,image_url,storage_path,review_date,created_at")
    .order("review_date", { ascending: false })
    .order("created_at", { ascending: false });
  return { reviews: (data ?? []) as Review[], error: error ? `Unable to load reviews: ${error.message}` : "" };
}

export default function ClientReviewsAdmin({ adminEmail }: { adminEmail: string }) {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [clientName, setClientName] = useState("");
  const [pujaName, setPujaName] = useState("");
  const [reviewText, setReviewText] = useState("");
  const [reviewDate, setReviewDate] = useState(todayInIndia());
  const [file, setFile] = useState<File | null>(null);
  const [editing, setEditing] = useState<Review | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const loadReviews = useCallback(async () => {
    const result = await fetchReviews();
    setReviews(result.reviews);
    if (result.error) setError(result.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const result = await fetchReviews();
      if (!active) return;
      setReviews(result.reviews);
      if (result.error) setError(result.error);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  function resetForm() {
    setClientName("");
    setPujaName("");
    setReviewText("");
    setReviewDate(todayInIndia());
    setFile(null);
    setEditing(null);
    const input = document.getElementById("client-review-image") as HTMLInputElement | null;
    if (input) input.value = "";
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    setError("");
    const selected = event.target.files?.[0] ?? null;
    if (!selected) {
      setFile(null);
      return;
    }
    if (!ACCEPTED_TYPES.includes(selected.type)) {
      setFile(null);
      event.target.value = "";
      setError("Please upload a JPG, PNG, or WebP image.");
      return;
    }
    if (selected.size > MAX_IMAGE_BYTES) {
      setFile(null);
      event.target.value = "";
      setError("The image must be 5 MB or smaller.");
      return;
    }
    setFile(selected);
  }

  function startEdit(review: Review) {
    setEditing(review);
    setClientName(review.client_name === "Devotee" ? "" : review.client_name);
    setPujaName(review.puja_name);
    setReviewText(review.review_text);
    setReviewDate(review.review_date);
    setFile(null);
    setMessage("");
    setError("");
    const input = document.getElementById("client-review-image") as HTMLInputElement | null;
    if (input) input.value = "";
    document.getElementById("client-reviews-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!pujaName.trim() || !reviewText.trim() || !reviewDate) {
      setError("Puja ka naam, review aur date zaroor bharein.");
      return;
    }
    if (clientName.trim().length > 100 || pujaName.trim().length > 150 || reviewText.trim().length > 3000) {
      setError("The client name can contain up to 100 characters, the puja name up to 150, and the review up to 3,000 characters.");
      return;
    }
    if (!editing && !file) {
      setError("Please select a screenshot or photo for the review.");
      return;
    }

    setSaving(true);
    const supabase = createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user || user.email?.toLowerCase() !== adminEmail.toLowerCase()) {
      setSaving(false);
      setError("Your admin session could not be verified. Please sign in again.");
      return;
    }

    let imageUrl = editing?.image_url ?? null;
    let storagePath = editing?.storage_path ?? null;
    let uploadedPath: string | null = null;

    if (file) {
      const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-80);
      uploadedPath = `reviews/${crypto.randomUUID()}-${safeName}`;
      const { error: uploadError } = await supabase.storage.from(BUCKET).upload(uploadedPath, file, {
        contentType: file.type,
        upsert: false,
        cacheControl: "3600",
      });
      if (uploadError) {
        setSaving(false);
        setError(`Image upload failed: ${uploadError.message}. Check the Storage policies.`);
        return;
      }
      imageUrl = supabase.storage.from(BUCKET).getPublicUrl(uploadedPath).data.publicUrl;
      storagePath = uploadedPath;
    }

    const values = {
      client_name: clientName.trim() || "Devotee",
      puja_name: pujaName.trim(),
      review_text: reviewText.trim(),
      review_date: reviewDate,
      image_url: imageUrl,
      storage_path: storagePath,
      updated_at: new Date().toISOString(),
    };

    const result = editing
      ? await supabase.from("client_reviews").update(values).eq("id", editing.id)
      : await supabase.from("client_reviews").insert(values);

    if (result.error) {
      if (uploadedPath) await supabase.storage.from(BUCKET).remove([uploadedPath]);
      setSaving(false);
      setError(`The review could not be saved: ${result.error.message}. Check the database RLS policy.`);
      return;
    }

    if (editing && file && editing.storage_path && editing.storage_path !== storagePath) {
      const { error: oldImageError } = await supabase.storage.from(BUCKET).remove([editing.storage_path]);
      if (oldImageError) setError(`The review was updated, but the previous image could not be removed: ${oldImageError.message}`);
    }

    resetForm();
    setMessage(editing ? "The review was updated successfully." : "The review was published on the public website.");
    await loadReviews();
    setSaving(false);
  }

  async function handleDelete(review: Review) {
    if (!window.confirm(`Delete the review for "${review.puja_name}"?`)) return;
    setError("");
    setMessage("");
    const supabase = createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user || user.email?.toLowerCase() !== adminEmail.toLowerCase()) {
      setError("Your admin session could not be verified. Please sign in again.");
      return;
    }

    const { error: deleteError } = await supabase.from("client_reviews").delete().eq("id", review.id);
    if (deleteError) {
      setError(`The review could not be deleted: ${deleteError.message}`);
      return;
    }
    if (review.storage_path) {
      const { error: storageError } = await supabase.storage.from(BUCKET).remove([review.storage_path]);
      if (storageError) setError(`The review was deleted, but its image could not be removed: ${storageError.message}`);
      else setMessage("The review was deleted successfully.");
    } else {
      setMessage("The review was deleted successfully.");
    }
    if (editing?.id === review.id) resetForm();
    await loadReviews();
  }

  return (
    <section className="mt-10 rounded-2xl border border-[var(--color-gold)]/30 bg-white p-5 shadow-sm sm:p-7">
      <h2 className="text-xl font-bold text-[var(--color-maroon)]">Manage Client Reviews</h2>
      <p className="mb-5 mt-1 text-sm text-gray-600">
        Publish WhatsApp screenshots or photos only with the client’s permission. Hide phone numbers and other private information before publishing. JPG, PNG, or WebP; maximum 5 MB.
      </p>

      <form id="client-reviews-form" onSubmit={handleSubmit} className="space-y-4">
        <label className="block text-sm font-semibold">
          Client name (optional)
          <input maxLength={100} value={clientName} onChange={(e) => setClientName(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5" placeholder="Example: A devotee" />
        </label>
        <label className="block text-sm font-semibold">
          Puja / Anushthan name *
          <input required maxLength={150} value={pujaName} onChange={(e) => setPujaName(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5" placeholder="Example: Maa Baglamukhi Hawan" />
        </label>
        <label className="block text-sm font-semibold">
          Client review / feedback *
          <textarea required rows={4} maxLength={3000} value={reviewText} onChange={(e) => setReviewText(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5" placeholder="Client ka actual feedback likhein..." />
          <span className="mt-1 block text-right text-xs font-normal text-gray-500">{reviewText.length}/3000</span>
        </label>
        <label className="block text-sm font-semibold">
          Review date *
          <input required type="date" value={reviewDate} onChange={(e) => setReviewDate(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5" />
        </label>
        <label className="block text-sm font-semibold">
          WhatsApp screenshot / client photo {!editing && "*"}
          <input id="client-review-image" type="file" accept="image/jpeg,image/png,image/webp" required={!editing} onChange={handleFileChange} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[var(--color-cream)] file:px-3 file:py-2" />
        </label>
        {editing?.image_url && <p className="text-sm text-gray-600">Current image: <a className="underline" href={editing.image_url} target="_blank" rel="noopener noreferrer">View image</a>. Selecting a new image is optional.</p>}
        {file && <p className="text-sm text-gray-600">Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</p>}
        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {message && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-800">{message}</p>}
        <div className="flex flex-wrap gap-3">
          <button disabled={saving} className="rounded-lg bg-[var(--color-maroon)] px-5 py-3 font-semibold text-white disabled:opacity-60">
            {saving ? "Saving..." : editing ? "Update Review" : "Publish Review"}
          </button>
          {editing && <button type="button" onClick={resetForm} className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700">Cancel edit</button>}
        </div>
      </form>

      <div className="mt-8">
        <h3 className="mb-3 font-bold text-[var(--color-maroon)]">Published reviews ({reviews.length})</h3>
        {loading ? <p className="text-sm text-gray-600">Loading reviews...</p> : reviews.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[var(--color-gold)]/50 bg-white p-6 text-sm text-gray-600">No client reviews have been published yet.</p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {reviews.map((review) => (
              <article key={review.id} className="overflow-hidden rounded-xl border border-[var(--color-gold)]/30 bg-white">
                {review.image_url && <img src={review.image_url} alt={`Client review for ${review.puja_name}`} className="h-48 w-full object-contain bg-gray-50" />}
                <div className="p-4">
                  <h4 className="font-bold text-[var(--color-maroon)]">{review.puja_name}</h4>
                  <p className="mt-1 text-xs text-gray-500">{review.client_name} · {review.review_date}</p>
                  <p className="mt-3 whitespace-pre-wrap text-sm text-gray-700">{review.review_text}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <button type="button" onClick={() => startEdit(review)} className="rounded-md border border-gray-300 px-3 py-1.5 text-sm font-semibold text-gray-700">Edit</button>
                    <button type="button" onClick={() => void handleDelete(review)} className="rounded-md border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50">Delete</button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}