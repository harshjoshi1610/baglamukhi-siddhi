"use client";

import ClientReviewsAdmin from "./ClientReviewsAdmin";
import PujasAdmin from "./PujasAdmin";
import { ChangeEvent, FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Phone } from "lucide-react";
import WhatsAppIcon from "../../components/WhatsAppIcon";
import { createClient } from "../../../lib/supabase/client";
import { phoneToWhatsAppDigits } from "../../../lib/phone";
import { formatIndianDate, todayInIndia } from "../../../lib/dates";
import { findMode } from "../../../lib/pujas";
import { refreshDailyDarshanCache } from "../../actions/darshan";

type Inquiry = {
  id: string;
  name: string;
  phone: string;
  puja_type: string;
  description: string | null;
  created_at: string;
  preferred_date?: string | null;
  puja_mode?: string | null;
  city?: string | null;
};

type GalleryPost = {
  id: string;
  title: string;
  description: string;
  title_en?: string | null;
  title_hi?: string | null;
  description_en?: string | null;
  description_hi?: string | null;
  image_url: string;
  storage_path: string;
  created_at: string;
};

type DarshanPost = {
  id: string;
  title: string;
  caption: string;
  image_url: string;
  storage_path: string;
  darshan_date: string;
  created_at: string;
};

type Section = "gallery" | "darshan" | "reviews" | "inquiries" | "pujas";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

/** Returns an error message, or "" if the image is acceptable. */
function checkImage(file: File): string {
  if (!ACCEPTED_TYPES.includes(file.type)) return "Sirf JPG, PNG ya WebP image upload karein.";
  if (file.size > MAX_IMAGE_BYTES) return "Image 5 MB se chhoti honi chahiye.";
  return "";
}

/** File names can contain anything; keep only safe characters for storage paths. */
function safeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-80);
}


async function fetchPosts() {
  const supabase = createClient();
  const bilingual = await supabase
    .from("gallery_posts")
    .select("id,title,description,title_en,title_hi,description_en,description_hi,image_url,storage_path,created_at")
    .order("created_at", { ascending: false });

  if (!bilingual.error) {
    return { posts: (bilingual.data ?? []) as GalleryPost[], error: "" };
  }

  // Backward-compatible read while the additive bilingual migration is pending.
  const legacy = await supabase
    .from("gallery_posts")
    .select("id,title,description,image_url,storage_path,created_at")
    .order("created_at", { ascending: false });
  if (legacy.error) return { posts: [] as GalleryPost[], error: `Posts load nahi hue: ${legacy.error.message}` };

  const posts = (legacy.data ?? []).map((post) => ({
    ...post,
    title_en: "",
    title_hi: post.title,
    description_en: "",
    description_hi: post.description,
  })) as GalleryPost[];
  return { posts, error: "" };
}

async function fetchDarshan() {
  const { data, error } = await createClient()
    .from("daily_darshan")
    .select("id,title,caption,image_url,storage_path,darshan_date,created_at")
    .order("darshan_date", { ascending: false })
    .order("created_at", { ascending: false });
  return { posts: (data ?? []) as DarshanPost[], error: error ? `Darshan load nahi hue: ${error.message}` : "" };
}

function usePostList<T>(fetchList: () => Promise<{ posts: T[]; error: string }>) {
  const [posts, setPosts] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const latestRead = useRef(0);

  const reload = useCallback(() => {
    const read = ++latestRead.current;
    return fetchList().catch(() => ({
      posts: [],
      error: "Photos load nahi hui. Internet connection check karein.",
    })).then((result) => {
      // A refresh after a write supersedes any older snapshot or read error.
      if (read !== latestRead.current) return;
      if (!result.error) setPosts(result.posts);
      setLoadError(result.error);
      setLoading(false);
    });
  }, [fetchList]);

  useEffect(() => {
    void reload();
    return () => { latestRead.current += 1; };
  }, [reload]);

  return { posts, loading, loadError, reload };
}

async function fetchInquiries() {
  try {
    const response = await fetch("/api/havan-bookings", { cache: "no-store" });
    const result = await response.json().catch(() => ({}));
    if (response.status === 401) {
      return { inquiries: [] as Inquiry[], error: "Your login has expired. Please log out and log in again." };
    }
    if (!response.ok || !Array.isArray(result.inquiries)) {
      return { inquiries: [] as Inquiry[], error: `Inquiries could not be loaded (error ${response.status}). Check that app/api/havan-bookings/route.ts is the booking API file and SUPABASE_SERVICE_ROLE_KEY is set.` };
    }
    return { inquiries: result.inquiries as Inquiry[], error: "" };
  } catch {
    return { inquiries: [] as Inquiry[], error: "Unable to load inquiries. Check your internet connection." };
  }
}

export default function PanditDashboard({ adminEmail }: { adminEmail: string }) {
  const router = useRouter();

  const [activeSection, setActiveSection] = useState<Section | null>(null);

  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(true);
  const [inquiriesError, setInquiriesError] = useState("");

  const { posts, loading, loadError, reload: reloadPosts } = usePostList(fetchPosts);
  const [titleEn, setTitleEn] = useState("");
  const [titleHi, setTitleHi] = useState("");
  const [descriptionEn, setDescriptionEn] = useState("");
  const [descriptionHi, setDescriptionHi] = useState("");
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editTitleEn, setEditTitleEn] = useState("");
  const [editTitleHi, setEditTitleHi] = useState("");
  const [editDescriptionEn, setEditDescriptionEn] = useState("");
  const [editDescriptionHi, setEditDescriptionHi] = useState("");
  const [savingCaptions, setSavingCaptions] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [publishing, setPublishing] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [darshanTitle, setDarshanTitle] = useState("Aaj ke Darshan");
  const [darshanCaption, setDarshanCaption] = useState("");
  const [darshanFile, setDarshanFile] = useState<File | null>(null);
  const [darshanBusy, setDarshanBusy] = useState(false);
  const [darshanMessage, setDarshanMessage] = useState("");
  const [darshanError, setDarshanError] = useState("");
  const { posts: darshanPosts, loadError: darshanLoadError, reload: reloadDarshan } = usePostList(fetchDarshan);

  useEffect(() => {
    let active = true;
    (async () => {
      const inquiryResult = await fetchInquiries();
      if (!active) return;
      setInquiries(inquiryResult.inquiries);
      setInquiriesError(inquiryResult.error);
      setInquiriesLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  async function reloadInquiries() {
    setInquiriesLoading(true);
    const result = await fetchInquiries();
    setInquiries(result.inquiries);
    setInquiriesError(result.error);
    setInquiriesLoading(false);
  }

  /** Confirms the session is still the admin before any write. */
  async function verifyAdmin(): Promise<boolean> {
    const supabase = createClient();
    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user || user.email?.toLowerCase() !== adminEmail.toLowerCase()) {
      await supabase.auth.signOut();
      router.replace("/pandit/login");
      return false;
    }
    return true;
  }

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    setError("");
    const selected = event.target.files?.[0] ?? null;
    if (!selected) { setFile(null); return; }
    const problem = checkImage(selected);
    if (problem) {
      setFile(null);
      event.target.value = "";
      setError(problem);
      return;
    }
    setFile(selected);
  }

  function onDarshanFileChange(event: ChangeEvent<HTMLInputElement>) {
    setDarshanError("");
    const selected = event.target.files?.[0] ?? null;
    if (!selected) { setDarshanFile(null); return; }
    const problem = checkImage(selected);
    if (problem) {
      setDarshanFile(null);
      event.target.value = "";
      setDarshanError(problem);
      return;
    }
    setDarshanFile(selected);
  }

  async function handlePublish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setError("");

    if (!file) { setError("Pehle image select karein."); return; }
    if (!titleEn.trim() || !titleHi.trim()) { setError("English aur Hindi dono photo titles zaroori hain."); return; }
    if (titleEn.trim().length > 120 || titleHi.trim().length > 120
      || descriptionEn.trim().length > 2000 || descriptionHi.trim().length > 2000) {
      setError("Title max 120 aur description max 2000 characters ka ho sakta hai.");
      return;
    }

    setPublishing(true);
    try {
      if (!(await verifyAdmin())) return;

      const supabase = createClient();
      const storagePath = `${crypto.randomUUID()}-${safeFileName(file.name)}`;
      const { error: uploadError } = await supabase.storage.from("gallery").upload(storagePath, file, {
        contentType: file.type,
        upsert: false,
        cacheControl: "3600",
      });
      if (uploadError) { setError(`Image upload fail hua: ${uploadError.message}. Storage policies check karein.`); return; }

      const { data: publicUrlData } = supabase.storage.from("gallery").getPublicUrl(storagePath);
      const { error: insertError } = await supabase.from("gallery_posts").insert({
        // Keep legacy fields in Hindi so older readers remain compatible.
        title: titleHi.trim(),
        description: descriptionHi.trim(),
        title_en: titleEn.trim(),
        title_hi: titleHi.trim(),
        description_en: descriptionEn.trim(),
        description_hi: descriptionHi.trim(),
        image_url: publicUrlData.publicUrl,
        storage_path: storagePath,
      });
      if (insertError) {
        // Avoid an orphaned image if the database insert is rejected.
        await supabase.storage.from("gallery").remove([storagePath]);
        setError(`Post save nahi hua: ${insertError.message}. Bilingual Gallery SQL migration apply hui hai, ye check karein.`);
        return;
      }

      setTitleEn("");
      setTitleHi("");
      setDescriptionEn("");
      setDescriptionHi("");
      setFile(null);
      const fileInput = document.getElementById("gallery-image") as HTMLInputElement | null;
      if (fileInput) fileInput.value = "";
      setMessage("Photo successfully public Gallery mein publish ho gayi.");
      await reloadPosts();
    } catch {
      setError("Kuch galat ho gaya. Internet connection check karke dobara koshish karein.");
    } finally {
      setPublishing(false);
    }
  }

  function beginEditCaptions(post: GalleryPost) {
    setEditingPostId(post.id);
    setEditTitleEn(post.title_en ?? "");
    setEditTitleHi(post.title_hi || post.title);
    setEditDescriptionEn(post.description_en ?? "");
    setEditDescriptionHi(post.description_hi || post.description);
    setError("");
    setMessage("");
  }

  async function saveCaptions(post: GalleryPost) {
    setError("");
    setMessage("");
    if (!editTitleEn.trim() || !editTitleHi.trim()) {
      setError("English aur Hindi dono photo titles zaroori hain.");
      return;
    }
    if (editTitleEn.trim().length > 120 || editTitleHi.trim().length > 120
      || editDescriptionEn.trim().length > 2000 || editDescriptionHi.trim().length > 2000) {
      setError("Title max 120 aur description max 2000 characters ka ho sakta hai.");
      return;
    }

    setSavingCaptions(true);
    try {
      if (!(await verifyAdmin())) return;
      const { error: updateError } = await createClient()
        .from("gallery_posts")
        .update({
          title: editTitleHi.trim(),
          description: editDescriptionHi.trim(),
          title_en: editTitleEn.trim(),
          title_hi: editTitleHi.trim(),
          description_en: editDescriptionEn.trim(),
          description_hi: editDescriptionHi.trim(),
        })
        .eq("id", post.id);

      if (updateError) {
        setError(`Captions save nahi hue: ${updateError.message}. Pehle bilingual gallery SQL migration apply karein.`);
        return;
      }

      setEditingPostId(null);
      setMessage("English aur Hindi captions successfully update ho gaye.");
      await reloadPosts();
    } catch {
      setError("Captions save nahi hue. Internet connection check karke dobara koshish karein.");
    } finally {
      setSavingCaptions(false);
    }
  }

  async function handleDelete(post: GalleryPost) {
    if (!window.confirm(`"${post.title}" ko gallery se delete karna hai?`)) return;
    setError("");
    setMessage("");
    const supabase = createClient();
    const { error: rowError } = await supabase.from("gallery_posts").delete().eq("id", post.id);
    if (rowError) { setError(`Post delete nahi hua: ${rowError.message}`); return; }
    const { error: storageError } = await supabase.storage.from("gallery").remove([post.storage_path]);
    if (storageError) setError(`Post delete ho gaya, lekin image storage se remove nahi hui: ${storageError.message}`);
    else setMessage("Gallery post delete ho gayi.");
    await reloadPosts();
  }

  async function handlePublishDarshan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setDarshanError("");
    setDarshanMessage("");

    if (!darshanFile) { setDarshanError("Aaj ke darshan ki photo select karein."); return; }
    const problem = checkImage(darshanFile);
    if (problem) { setDarshanError(problem); return; }
    if (!darshanTitle.trim() || darshanTitle.trim().length > 120 || darshanCaption.trim().length > 2000) {
      setDarshanError("Title max 120 aur caption max 2000 characters ka ho sakta hai.");
      return;
    }

    setDarshanBusy(true);
    try {
      if (!(await verifyAdmin())) return;

      const supabase = createClient();
      const storagePath = `darshan/${crypto.randomUUID()}-${safeFileName(darshanFile.name)}`;
      const { error: uploadError } = await supabase.storage.from("gallery").upload(storagePath, darshanFile, {
        contentType: darshanFile.type,
        upsert: false,
        cacheControl: "3600",
      });
      if (uploadError) { setDarshanError(`Photo upload fail hua: ${uploadError.message}`); return; }

      const imageUrl = supabase.storage.from("gallery").getPublicUrl(storagePath).data.publicUrl;
      const { error: insertError } = await supabase.from("daily_darshan").insert({
        title: darshanTitle.trim(),
        caption: darshanCaption.trim(),
        image_url: imageUrl,
        storage_path: storagePath,
        darshan_date: todayInIndia(),
      });
      if (insertError) {
        await supabase.storage.from("gallery").remove([storagePath]);
        setDarshanError(`Darshan save nahi hua: ${insertError.message}. SQL setup check karein.`);
        return;
      }

      setDarshanTitle("Aaj ke Darshan");
      setDarshanCaption("");
      setDarshanFile(null);
      const input = document.getElementById("darshan-image") as HTMLInputElement | null;
      if (input) input.value = "";
      // Refresh the public homepage cache immediately after the DB insert.
      const cacheRefreshed = await refreshDailyDarshanCache();
      setDarshanMessage(
        cacheRefreshed
          ? "Aaj ke darshan homepage par publish ho gaye."
          : "Darshan publish ho gaye. Homepage cache will refresh automatically within 5 minutes.",
      );
      await reloadDarshan();
    } catch {
      setDarshanError("Kuch galat ho gaya. Internet connection check karke dobara koshish karein.");
    } finally {
      setDarshanBusy(false);
    }
  }

  async function handleDeleteDarshan(post: DarshanPost) {
    if (!window.confirm("Is darshan update ko delete karna hai?")) return;
    setDarshanError("");
    setDarshanMessage("");
    const supabase = createClient();
    const { error: rowError } = await supabase.from("daily_darshan").delete().eq("id", post.id);
    if (rowError) { setDarshanError(`Delete fail hua: ${rowError.message}`); return; }

    // The DB row is gone, so invalidate even if the separate storage cleanup fails.
    const cacheRefreshed = await refreshDailyDarshanCache();
    const { error: storageError } = await supabase.storage.from("gallery").remove([post.storage_path]);
    if (storageError) {
      setDarshanError(`Darshan delete ho gaya, lekin image storage se remove nahi hui: ${storageError.message}`);
    } else {
      setDarshanMessage(
        cacheRefreshed
          ? "Darshan update delete ho gaya."
          : "Darshan delete ho gaya. Homepage cache will refresh automatically within 5 minutes.",
      );
    }
    await reloadDarshan();
  }

  async function handleSignOut() {
    await createClient().auth.signOut();
    router.replace("/pandit/login");
    router.refresh();
  }


  // Mark repeat inquiries from the same phone number.
  const phoneCounts = inquiries.reduce<Record<string, number>>((acc, item) => {
    const key = phoneToWhatsAppDigits(item.phone);
    acc[key] = (acc[key] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <main className="min-h-dvh bg-[var(--color-yellow-light)] px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-gold)]">Baglamukhi Siddhi</p>
            <h1 className="mt-1 text-3xl font-bold text-[var(--color-maroon)]">Pandit Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600">Logged in: {adminEmail}</p>
          </div>
          <div className="flex gap-3">
            <Link href="/" className="rounded-lg border border-[var(--color-maroon)] px-4 py-2 text-sm font-semibold text-[var(--color-maroon)]">View website</Link>
            <button type="button" onClick={handleSignOut} className="rounded-lg bg-[var(--color-maroon)] px-4 py-2 text-sm font-semibold text-white">Logout</button>
          </div>
        </div>

        {activeSection === null && (
          <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <button type="button" onClick={() => { setActiveSection("inquiries"); void reloadInquiries(); }} className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="text-2xl" aria-hidden="true">📋</span>
              <h2 className="mt-3 text-lg font-bold text-[var(--color-maroon)]">Inquiry Table</h2>
              <p className="mt-2 text-sm text-gray-600">Booking requests from the website. Call or WhatsApp devotees directly.</p>
              <p className="mt-4 text-sm font-semibold text-[var(--color-gold)]">
                {inquiriesLoading ? "Loading…" : `${inquiries.length} inquiries`} · Open →
              </p>
            </button>
            <button type="button" onClick={() => setActiveSection("gallery")} className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="text-2xl" aria-hidden="true">🖼️</span>
              <h2 className="mt-3 text-lg font-bold text-[var(--color-maroon)]">Publish a gallery photo</h2>
              <p className="mt-2 text-sm text-gray-600">Publish new photos and manage existing gallery images.</p>
              <p className="mt-4 text-sm font-semibold text-[var(--color-gold)]">{posts.length} published · Open →</p>
            </button>
            <button type="button" onClick={() => setActiveSection("darshan")} className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="text-2xl" aria-hidden="true">🙏</span>
              <h2 className="mt-3 text-lg font-bold text-[var(--color-maroon)]">Update Daily Darshan photo</h2>
              <p className="mt-2 text-sm text-gray-600">Publish daily darshan photos and manage or remove existing updates.</p>
              <p className="mt-4 text-sm font-semibold text-[var(--color-gold)]">{darshanPosts.length} published · Open →</p>
            </button>
            <button type="button" onClick={() => setActiveSection("reviews")} className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="text-2xl" aria-hidden="true">💬</span>
              <h2 className="mt-3 text-lg font-bold text-[var(--color-maroon)]">Add Client Reviews</h2>
              <p className="mt-2 text-sm text-gray-600">Add, edit, and delete client reviews and images.</p>
              <p className="mt-4 text-sm font-semibold text-[var(--color-gold)]">Manage reviews · Open →</p>
            </button>
            <button type="button" onClick={() => setActiveSection("pujas")} className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="text-2xl" aria-hidden="true">🪔</span>
              <h2 className="mt-3 text-lg font-bold text-[var(--color-maroon)]">Manage Pujas</h2>
              <p className="mt-2 text-sm text-gray-600">Add, edit or delete pujas. Pin up to 6 as cards with a photo on the Pujas page.</p>
              <p className="mt-4 text-sm font-semibold text-[var(--color-gold)]">Manage pujas · Open →</p>
            </button>
          </section>
        )}

        {activeSection !== null && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-semibold text-[var(--color-maroon)]">
              {activeSection === "gallery" ? "Gallery Photos" : activeSection === "darshan" ? "Daily Darshan" : activeSection === "reviews" ? "Client Reviews" : activeSection === "pujas" ? "Pujas" : "Inquiry Table"}
            </p>
            <button type="button" onClick={() => setActiveSection(null)} className="rounded-lg border border-[var(--color-maroon)] px-4 py-2 text-sm font-semibold text-[var(--color-maroon)] hover:bg-white">← Back to dashboard options</button>
          </div>
        )}

        {activeSection === "gallery" && (
          <>
            <section className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="text-xl font-bold text-[var(--color-maroon)]">Publish a gallery photo</h2>
              <p className="mt-1 mb-5 text-sm text-gray-600">Publish karte hi photo public website par dikhne lagegi. JPG, PNG ya WebP; maximum 5 MB.</p>
              <form onSubmit={handlePublish} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block text-sm font-semibold">Photo title – English *
                    <input required maxLength={120} value={titleEn} onChange={(e) => setTitleEn(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-[var(--color-gold)]" placeholder="Example: Maa Baglamukhi Hawan" />
                  </label>
                  <label className="block text-sm font-semibold">Photo title – Hindi *
                    <input required maxLength={120} value={titleHi} onChange={(e) => setTitleHi(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-[var(--color-gold)]" placeholder="उदाहरण: माँ बगलामुखी हवन" />
                  </label>
                  <label className="block text-sm font-semibold">Description – English
                    <textarea maxLength={2000} rows={4} value={descriptionEn} onChange={(e) => setDescriptionEn(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-[var(--color-gold)]" placeholder="Describe the puja or event in English..." />
                    <span className="mt-1 block text-right text-xs font-normal text-gray-500">{descriptionEn.length}/2000</span>
                  </label>
                  <label className="block text-sm font-semibold">Description – Hindi
                    <textarea maxLength={2000} rows={4} value={descriptionHi} onChange={(e) => setDescriptionHi(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-[var(--color-gold)]" placeholder="इस पूजा या कार्यक्रम के बारे में लिखें..." />
                    <span className="mt-1 block text-right text-xs font-normal text-gray-500">{descriptionHi.length}/2000</span>
                  </label>
                </div>
                <p className="text-xs text-gray-500">English aur Hindi dono titles zaroori hain. Existing photo captions migration ke baad Hindi fields mein preserve rahenge.</p>
                <label className="block text-sm font-semibold">Photo *
                  <input id="gallery-image" required type="file" accept="image/jpeg,image/png,image/webp" onChange={onFileChange} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[var(--color-cream)] file:px-3 file:py-2" />
                </label>
                {file && <p className="text-sm text-gray-600">Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</p>}
                {(error || loadError) && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error || loadError}</p>}
                {message && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-800">{message}</p>}
                <button disabled={publishing} className="rounded-lg bg-[var(--color-maroon)] px-5 py-3 font-semibold text-white hover:bg-[var(--color-maroon-dark)] disabled:opacity-60">{publishing ? "Publishing..." : "Publish to Gallery"}</button>
              </form>
            </section>

            <section className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold text-[var(--color-maroon)]">Published posts</h2>
                <span className="text-sm text-gray-600">{posts.length} total</span>
              </div>
              {loading ? (
                <p className="text-sm text-gray-600">Loading posts...</p>
              ) : posts.length === 0 ? (
                <p className="rounded-xl border border-dashed border-[var(--color-gold)]/50 bg-white p-6 text-sm text-gray-600">Abhi koi photo publish nahi hui hai.</p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {posts.map((post) => (
                    <article key={post.id} className="overflow-hidden rounded-xl border border-[var(--color-gold)]/30 bg-white shadow-sm">
                      <div className="flex min-h-52 items-center justify-center bg-[#241b18] p-3">
                        <img src={post.image_url} alt={post.title_hi || post.title} className="max-h-72 w-auto max-w-full object-contain" />
                      </div>
                      <div className="p-4">
                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">English</p>
                        <h3 className="font-bold text-[var(--color-maroon)]">{post.title_en || "English title pending"}</h3>
                        <p className="mt-1 line-clamp-2 whitespace-pre-wrap text-sm text-gray-600">{post.description_en || "English description pending"}</p>
                        <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-gray-500">हिंदी</p>
                        <h3 className="font-bold text-[var(--color-maroon)]">{post.title_hi || post.title}</h3>
                        <p className="mt-1 line-clamp-2 whitespace-pre-wrap text-sm text-gray-600">{post.description_hi || post.description || "विवरण उपलब्ध नहीं है"}</p>
                        <p className="mt-3 text-xs text-gray-400">{new Date(post.created_at).toLocaleDateString("en-IN")}</p>
                        {editingPostId === post.id ? (
                          <div className="mt-4 space-y-3 rounded-lg border border-[var(--color-gold)]/40 bg-[var(--color-cream)] p-3">
                            <label className="block text-sm font-semibold">Title – English
                              <input maxLength={120} value={editTitleEn} onChange={(e) => setEditTitleEn(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
                            </label>
                            <label className="block text-sm font-semibold">Title – Hindi
                              <input maxLength={120} value={editTitleHi} onChange={(e) => setEditTitleHi(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
                            </label>
                            <label className="block text-sm font-semibold">Description – English
                              <textarea rows={3} maxLength={2000} value={editDescriptionEn} onChange={(e) => setEditDescriptionEn(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
                            </label>
                            <label className="block text-sm font-semibold">Description – Hindi
                              <textarea rows={3} maxLength={2000} value={editDescriptionHi} onChange={(e) => setEditDescriptionHi(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2" />
                            </label>
                            <div className="flex flex-wrap gap-2">
                              <button type="button" disabled={savingCaptions} onClick={() => void saveCaptions(post)} className="rounded-md bg-[var(--color-maroon)] px-3 py-2 text-sm font-semibold text-white disabled:opacity-60">{savingCaptions ? "Saving..." : "Save captions"}</button>
                              <button type="button" onClick={() => setEditingPostId(null)} className="rounded-md border border-gray-300 px-3 py-2 text-sm font-semibold">Cancel</button>
                            </div>
                          </div>
                        ) : (
                          <button type="button" onClick={() => beginEditCaptions(post)} className="mt-3 rounded-md border border-[var(--color-maroon)] px-3 py-1.5 text-sm font-semibold text-[var(--color-maroon)]">Edit English / Hindi captions</button>
                        )}
                        <button type="button" onClick={() => void handleDelete(post)} className="mt-3 rounded-md border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50">Delete post</button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          </>
        )}

        {activeSection === "darshan" && (
          <section className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-xl font-bold text-[var(--color-maroon)]">Aaj Ke Darshan update karein</h2>
            <p className="mb-5 mt-1 text-sm text-gray-600">Yahan publish ki gayi photo aur caption homepage par dikhenge. Roz naya update add kar sakte hain; purane updates history mein rahenge.</p>
            <form onSubmit={handlePublishDarshan} className="space-y-4">
              <label className="block text-sm font-semibold">Title *
                <input required maxLength={120} value={darshanTitle} onChange={(e) => setDarshanTitle(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5" />
              </label>
              <label className="block text-sm font-semibold">Caption / sandesh
                <textarea rows={3} maxLength={2000} value={darshanCaption} onChange={(e) => setDarshanCaption(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5" placeholder="Aaj ke darshan ke saath bhakton ke liye sandesh..." />
              </label>
              <label className="block text-sm font-semibold">Darshan photo *
                <input id="darshan-image" required type="file" accept="image/jpeg,image/png,image/webp" onChange={onDarshanFileChange} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 text-sm" />
              </label>
              {darshanFile && <p className="text-sm text-gray-600">Selected: {darshanFile.name} ({(darshanFile.size / 1024 / 1024).toFixed(2)} MB)</p>}
              {(darshanError || darshanLoadError) && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{darshanError || darshanLoadError}</p>}
              {darshanMessage && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-800">{darshanMessage}</p>}
              <button disabled={darshanBusy} className="rounded-lg bg-[var(--color-maroon)] px-5 py-3 font-semibold text-white disabled:opacity-60">{darshanBusy ? "Publishing..." : "Publish Aaj Ke Darshan"}</button>
            </form>
            <div className="mt-8">
              <h3 className="mb-3 font-bold text-[var(--color-maroon)]">Darshan updates ({darshanPosts.length})</h3>
              {darshanPosts.length === 0 ? (
                <p className="text-sm text-gray-500">Abhi koi darshan update nahi hai.</p>
              ) : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {darshanPosts.map((post) => (
                    <article key={post.id} className="overflow-hidden rounded-xl border border-gray-200">
                      <img src={post.image_url} alt={post.title} className="h-44 w-full object-cover" />
                      <div className="p-3">
                        <p className="font-semibold text-[var(--color-maroon)]">{post.title}</p>
                        <p className="mt-1 whitespace-pre-wrap text-sm text-gray-600">{post.caption}</p>
                        <p className="mt-2 text-xs text-gray-500">{post.darshan_date}</p>
                        <button type="button" onClick={() => void handleDeleteDarshan(post)} className="mt-3 rounded-md border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-700">Delete update</button>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}

        {activeSection === "reviews" && <ClientReviewsAdmin adminEmail={adminEmail} />}

        {activeSection === "pujas" && <PujasAdmin adminEmail={adminEmail} />}

        {activeSection === "inquiries" && (
          <section className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[var(--color-maroon)]">Website Inquiries</h2>
                <p className="mt-1 text-sm text-gray-600">
                  Total: {inquiries.length}
                </p>
              </div>
              <button type="button" onClick={() => void reloadInquiries()} disabled={inquiriesLoading} className="rounded-lg border border-[var(--color-maroon)] px-4 py-2 text-sm font-semibold text-[var(--color-maroon)] disabled:opacity-50">
                {inquiriesLoading ? "Loading..." : "Refresh"}
              </button>
            </div>

            {inquiriesError && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{inquiriesError}</p>}

            {inquiriesLoading ? (
              <p className="py-6 text-sm text-gray-600">Loading inquiries...</p>
            ) : inquiries.length === 0 ? (
              <p className="rounded-lg border border-dashed p-6 text-sm text-gray-600">Abhi koi inquiry nahi aayi hai.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] table-fixed border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[var(--color-cream)] text-[var(--color-maroon)]">
                      <th className="w-10 border p-3">#</th>
                      <th className="border p-3">Name</th>
                      <th className="w-48 border p-3">Phone / Contact</th>
                      <th className="border p-3">Puja</th>
                      <th className="border p-3">Preferred date / Mode / City</th>
                      <th className="border p-3">Description</th>
                      <th className="w-28 border p-3">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map((inquiry, index) => {
                      const digits = phoneToWhatsAppDigits(inquiry.phone);
                      const isRepeat = (phoneCounts[digits] ?? 0) > 1;
                      return (
                        <tr key={inquiry.id} className="align-top hover:bg-gray-50">
                          <td className="border p-3">{index + 1}</td>
                          <td className="border p-3 font-medium">
                            {inquiry.name}
                            {isRepeat && <span className="ml-2 rounded bg-gray-200 px-1.5 py-0.5 text-xs font-normal text-gray-700">repeat</span>}
                          </td>
                          <td className="border p-3">
                            <div className="break-all">{inquiry.phone}</div>
                            <div className="mt-2 flex flex-wrap gap-2">
                              <a href={`tel:+${digits}`} className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-maroon)] px-2.5 py-1 text-xs font-semibold text-white">
                                <Phone size={14} color="#ffffff" aria-hidden="true" /> Call
                              </a>
                              <a href={`https://wa.me/${digits}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-md bg-green-700 px-2.5 py-1 text-xs font-semibold text-white">
                                <WhatsAppIcon size={14} /> WhatsApp
                              </a>
                            </div>
                          </td>
                          <td className="border p-3">{inquiry.puja_type}</td>
                          <td className="border p-3">
                            {inquiry.preferred_date || inquiry.puja_mode || inquiry.city ? (
                              <div className="space-y-1">
                                {inquiry.preferred_date && (
                                  <div className={`font-semibold ${inquiry.preferred_date < todayInIndia() ? "text-gray-500 line-through" : "text-[var(--color-maroon)]"}`}>
                                    📅 {formatIndianDate(inquiry.preferred_date)}
                                  </div>
                                )}
                                {inquiry.puja_mode && <div>{findMode(inquiry.puja_mode)?.en ?? inquiry.puja_mode}</div>}
                                {inquiry.city && <div>📍 {inquiry.city}</div>}
                              </div>
                            ) : (
                              <span className="text-gray-500">—</span>
                            )}
                          </td>
                          <td className="border p-3 whitespace-pre-wrap break-words">{inquiry.description || "—"}</td>
                          <td className="border p-3">{new Date(inquiry.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata" })}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}
