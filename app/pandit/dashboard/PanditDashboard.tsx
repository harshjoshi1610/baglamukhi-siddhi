"use client";

import ClientReviewsAdmin from "./ClientReviewsAdmin";

import { ChangeEvent, FormEvent, useEffect, useState } from "react";

import { useRouter } from "next/navigation";

import { createClient } from "../../../lib/supabase/client";



type Inquiry = {
  id: string;
  name: string;
  phone: string;
  puja_type: string;
  description: string | null;
  created_at: string;
};

type GalleryPost = {

  id: string;

  title: string;

  description: string;

  image_url: string;

  storage_path: string;

  created_at: string;

};



const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];



export default function PanditDashboard({ adminEmail }: { adminEmail: string }) {

  const router = useRouter();

  const [activeSection, setActiveSection] = useState<"gallery" | "darshan" | "reviews" | "inquiries" | null>(null);
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [inquiriesLoading, setInquiriesLoading] = useState(false);
  const [inquiriesError, setInquiriesError] = useState("");
  const [posts, setPosts] = useState<GalleryPost[]>([]);

  const [title, setTitle] = useState("");

  const [description, setDescription] = useState("");

  const [file, setFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(true);

  const [publishing, setPublishing] = useState(false);

  const [message, setMessage] = useState("");

  const [error, setError] = useState("");

  const [darshanTitle, setDarshanTitle] = useState("Daily Darshan");

  const [darshanCaption, setDarshanCaption] = useState("");

  const [darshanFile, setDarshanFile] = useState<File | null>(null);

  const [darshanBusy, setDarshanBusy] = useState(false);

  const [darshanMessage, setDarshanMessage] = useState("");

  const [darshanError, setDarshanError] = useState("");

  const [darshanPosts, setDarshanPosts] = useState<Array<{id:string;title:string;caption:string;image_url:string;storage_path:string;darshan_date:string;created_at:string}>>([]);



  async function loadDarshan() {

    const { data, error: loadError } = await createClient().from("daily_darshan").select("id,title,caption,image_url,storage_path,darshan_date,created_at").order("darshan_date", { ascending: false }).order("created_at", { ascending: false });

    if (loadError) setDarshanError(`Unable to load daily darshan: ${loadError.message}`);

    else setDarshanPosts(data ?? []);

  }



  async function loadPosts() {

    const supabase = createClient();

    const { data, error: queryError } = await supabase

      .from("gallery_posts")

      .select("id,title,description,image_url,storage_path,created_at")

      .order("created_at", { ascending: false });

    if (queryError) setError(`Unable to load gallery posts: ${queryError.message}`);

    else setPosts((data ?? []) as GalleryPost[]);

    setLoading(false);

  }



  async function loadInquiries() {
    setInquiriesLoading(true);
    setInquiriesError("");

    try {
      const response = await fetch("/api/havan-bookings", { cache: "no-store" });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Unable to load inquiries.");
      setInquiries(Array.isArray(result.inquiries) ? result.inquiries : []);
    } catch (error) {
      setInquiriesError(error instanceof Error ? error.message : "Unable to load inquiries.");
    } finally {
      setInquiriesLoading(false);
    }
  }

  useEffect(() => {
    void loadPosts();
    void loadDarshan();
    void loadInquiries();
  }, []);



  function onFileChange(event: ChangeEvent<HTMLInputElement>) {

    setError("");

    const selected = event.target.files?.[0] ?? null;

    if (!selected) { setFile(null); return; }

    if (!ACCEPTED_TYPES.includes(selected.type)) {

      setFile(null);

      event.target.value = "";

      setError("Please upload an image in JPG, PNG, or WebP format.");

      return;

    }

    if (selected.size > MAX_IMAGE_BYTES) {

      setFile(null);

      event.target.value = "";

      setError("The image must be smaller than 5 MB.");

      return;

    }

    setFile(selected);

  }



  async function handlePublish(event: FormEvent<HTMLFormElement>) {

    event.preventDefault();

    setMessage("");

    setError("");

    if (!file) { setError("Please select an image first."); return; }

    if (!title.trim()) { setError("Please enter a title for the photo."); return; }

    if (title.trim().length > 120 || description.trim().length > 2000) {

      setError("The title can contain up to 120 characters and the description up to 2,000 characters.");

      return;

    }



    setPublishing(true);

    const supabase = createClient();

    const { data: { user }, error: userError } = await supabase.auth.getUser();

    if (userError || !user || user.email?.toLowerCase() !== adminEmail.toLowerCase()) {

      setPublishing(false);

      setError("Unable to verify the administrator session. Please sign in again.");

      await supabase.auth.signOut();

      router.replace("/pandit/login");

      return;

    }



    const safeName = file.name.replace(/[^a-zA-Z0-9.\_-]/g, "-");

    const storagePath = `${crypto.randomUUID()}-${safeName}`;

    const { error: uploadError } = await supabase.storage.from("gallery").upload(storagePath, file, {

      contentType: file.type,

      upsert: false,

      cacheControl: "3600",

    });

    if (uploadError) {

      setPublishing(false);

      setError(`Image upload failed: ${uploadError.message}. Please check the storage policies.`);

      return;

    }



    const { data: publicUrlData } = supabase.storage.from("gallery").getPublicUrl(storagePath);

    const { error: insertError } = await supabase.from("gallery_posts").insert({

      title: title.trim(),

      description: description.trim(),

      image_url: publicUrlData.publicUrl,

      storage_path: storagePath,

    });



    if (insertError) {

      // Avoid orphaned image if database insert is rejected.

      await supabase.storage.from("gallery").remove([storagePath]);

      setPublishing(false);

      setError(`Unable to save the post: ${insertError.message}. Please check the database RLS policy.`);

      return;

    }



    setTitle("");

    setDescription("");

    setFile(null);

    const fileInput = document.getElementById("gallery-image") as HTMLInputElement | null;

    if (fileInput) fileInput.value = "";

    setMessage("The photo has been published to the public gallery successfully.");

    await loadPosts();

    setPublishing(false);

  }



  async function handleDelete(post: GalleryPost) {

    if (!window.confirm(`Are you sure you want to delete "${post.title}" from the gallery?`)) return;

    setError("");

    setMessage("");

    const supabase = createClient();

    const { error: rowError } = await supabase.from("gallery_posts").delete().eq("id", post.id);

    if (rowError) { setError(`Unable to delete the post: ${rowError.message}`); return; }

    const { error: storageError } = await supabase.storage.from("gallery").remove([post.storage_path]);

    if (storageError) setError(`The post was deleted, but the image could not be removed from storage: ${storageError.message}`);

    else setMessage("The gallery post was deleted successfully.");

    await loadPosts();

  }



  async function handlePublishDarshan(event: FormEvent<HTMLFormElement>) {

    event.preventDefault(); setDarshanError(""); setDarshanMessage("");

    if (!darshanFile) { setDarshanError("Please select a photo for Daily Darshan."); return; }

    if (!ACCEPTED_TYPES.includes(darshanFile.type) || darshanFile.size > MAX_IMAGE_BYTES) { setDarshanError("Please select a JPG, PNG, or WebP image smaller than 5 MB."); return; }

    if (!darshanTitle.trim() || darshanTitle.trim().length > 120 || darshanCaption.trim().length > 2000) { setDarshanError("The title can contain up to 120 characters and the caption up to 2,000 characters."); return; }

    setDarshanBusy(true);

    const supabase = createClient();

    const { data: { user } } = await supabase.auth.getUser();

    if (!user || user.email?.toLowerCase() !== adminEmail.toLowerCase()) { setDarshanBusy(false); setDarshanError("Unable to verify the administrator session. Please sign in again."); return; }

    const safeName = darshanFile.name.replace(/[^a-zA-Z0-9.\_-]/g, "-");

    const storagePath = `darshan/${crypto.randomUUID()}-${safeName}`;

    const { error: uploadError } = await supabase.storage.from("gallery").upload(storagePath, darshanFile, { contentType: darshanFile.type, upsert: false, cacheControl: "3600" });

    if (uploadError) { setDarshanBusy(false); setDarshanError(`Photo upload failed: ${uploadError.message}`); return; }

    const imageUrl = supabase.storage.from("gallery").getPublicUrl(storagePath).data.publicUrl;

    const parts = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(new Date());

    const dateParts = Object.fromEntries(parts.map(part => [part.type, part.value]));

    const today = `${dateParts.year}-${dateParts.month}-${dateParts.day}`;

    const { error: insertError } = await supabase.from("daily_darshan").insert({ title: darshanTitle.trim(), caption: darshanCaption.trim(), image_url: imageUrl, storage_path: storagePath, darshan_date: today });

    if (insertError) { await supabase.storage.from("gallery").remove([storagePath]); setDarshanBusy(false); setDarshanError(`Unable to save the Daily Darshan update: ${insertError.message}. Please check the SQL setup.`); return; }

    setDarshanTitle("Daily Darshan"); setDarshanCaption(""); setDarshanFile(null);

    const input = document.getElementById("darshan-image") as HTMLInputElement | null; if (input) input.value = "";

    setDarshanMessage("The Daily Darshan update has been published on the homepage."); await loadDarshan(); setDarshanBusy(false);

  }



  async function handleDeleteDarshan(post: (typeof darshanPosts)[number]) {

    if (!window.confirm("Are you sure you want to delete this Daily Darshan update?")) return;

    const supabase = createClient();

    const { error: rowError } = await supabase.from("daily_darshan").delete().eq("id", post.id);

    if (rowError) { setDarshanError(`Deletion failed: ${rowError.message}`); return; }

    const { error: storageError } = await supabase.storage.from("gallery").remove([post.storage_path]);

    if (storageError) setDarshanError(`The Daily Darshan update was deleted, but the image could not be removed from storage: ${storageError.message}`);

    else setDarshanMessage("The Daily Darshan update was deleted successfully.");

    await loadDarshan();

  }



  async function handleSignOut() {

    const supabase = createClient();

    await supabase.auth.signOut();

    router.replace("/pandit/login");

    router.refresh();

  }



  return (
    <main className="min-h-[70vh] bg-[var(--color-yellow-light)] px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-[var(--color-gold)]">Baglamukhi Siddhi</p>
            <h1 className="mt-1 text-3xl font-bold text-[var(--color-maroon)]">Pandit Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600">Logged in: {adminEmail}</p>
          </div>
          <div className="flex gap-3">
            <a href="/gallery" className="rounded-lg border border-[var(--color-maroon)] px-4 py-2 text-sm font-semibold text-[var(--color-maroon)]">View public gallery</a>
            <button onClick={handleSignOut} className="rounded-lg bg-[var(--color-maroon)] px-4 py-2 text-sm font-semibold text-white">Logout</button>
          </div>
        </div>

        {activeSection === null && (
          <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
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
            <button type="button" onClick={() => { setActiveSection("inquiries"); void loadInquiries(); }} className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-6 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
              <span className="text-2xl" aria-hidden="true">📋</span>
              <h2 className="mt-3 text-lg font-bold text-[var(--color-maroon)]">Inquiry Table</h2>
              <p className="mt-2 text-sm text-gray-600">View website inquiries, including contact details and puja requirements.</p>
              <p className="mt-4 text-sm font-semibold text-[var(--color-gold)]">{inquiries.length} inquiries · Open →</p>
            </button>
          </section>
        )}

        {activeSection !== null && (
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <p className="font-semibold text-[var(--color-maroon)]">
              {activeSection === "gallery" ? "Gallery Photos" : activeSection === "darshan" ? "Daily Darshan" : activeSection === "reviews" ? "Client Reviews" : "Inquiry Table"}
            </p>
            <button type="button" onClick={() => setActiveSection(null)} className="rounded-lg border border-[var(--color-maroon)] px-4 py-2 text-sm font-semibold text-[var(--color-maroon)] hover:bg-white">← Back to dashboard options</button>
          </div>
        )}

        {activeSection === "gallery" && (
          <>
            <section className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-5 shadow-sm sm:p-7">
              <h2 className="text-xl font-bold text-[var(--color-maroon)]">Publish a gallery photo</h2>
              <p className="mt-1 mb-5 text-sm text-gray-600">The photo will appear on the public website as soon as it is published. Accepted formats: JPG, PNG, or WebP; maximum size: 5 MB.</p>
              <form onSubmit={handlePublish} className="space-y-4">
                <label className="block text-sm font-semibold">Photo title *
                  <input required maxLength={120} value={title} onChange={(e) => setTitle(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-[var(--color-gold)]" placeholder="Example: Maa Baglamukhi Hawan" />
                </label>
                <label className="block text-sm font-semibold">Description
                  <textarea maxLength={2000} rows={4} value={description} onChange={(e) => setDescription(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 outline-none focus:border-[var(--color-gold)]" placeholder="Describe the puja or event..." />
                  <span className="mt-1 block text-right text-xs font-normal text-gray-500">{description.length}/2000</span>
                </label>
                <label className="block text-sm font-semibold">Photo *
                  <input id="gallery-image" required type="file" accept="image/jpeg,image/png,image/webp" onChange={onFileChange} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[var(--color-cream)] file:px-3 file:py-2" />
                </label>
                {file && <p className="text-sm text-gray-600">Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</p>}
                {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
                {message && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-800">{message}</p>}
                <button disabled={publishing} className="rounded-lg bg-[var(--color-maroon)] px-5 py-3 font-semibold text-white hover:bg-[var(--color-maroon-dark)] disabled:opacity-60">{publishing ? "Publishing..." : "Publish to Gallery"}</button>
              </form>
            </section>

            <section className="mt-8">
              <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-bold text-[var(--color-maroon)]">Published posts</h2><span className="text-sm text-gray-600">{posts.length} total</span></div>
              {loading ? <p className="text-sm text-gray-600">Loading posts...</p> : posts.length === 0 ? <p className="rounded-xl border border-dashed border-[var(--color-gold)]/50 bg-white p-6 text-sm text-gray-600">No photos have been published yet.</p> : (
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {posts.map((post) => <article key={post.id} className="overflow-hidden rounded-xl border border-[var(--color-gold)]/30 bg-white shadow-sm">
                    <img src={post.image_url} alt={post.title} className="h-52 w-full object-cover" />
                    <div className="p-4"><h3 className="font-bold text-[var(--color-maroon)]">{post.title}</h3><p className="mt-2 line-clamp-3 whitespace-pre-wrap text-sm text-gray-600">{post.description || "No description"}</p><p className="mt-3 text-xs text-gray-400">{new Date(post.created_at).toLocaleDateString()}</p><button onClick={() => void handleDelete(post)} className="mt-3 rounded-md border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-700 hover:bg-red-50">Delete post</button></div>
                  </article>)}
                </div>
              )}
            </section>
          </>
        )}

        {activeSection === "darshan" && (
          <section className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-5 shadow-sm sm:p-7">
            <h2 className="text-xl font-bold text-[var(--color-maroon)]">Update Daily Darshan</h2>
            <p className="mb-5 mt-1 text-sm text-gray-600">The published photo and caption will appear on the homepage. You can publish a new update each day; previous updates will remain in the history.</p>
            <form onSubmit={handlePublishDarshan} className="space-y-4">
              <label className="block text-sm font-semibold">Title *<input required maxLength={120} value={darshanTitle} onChange={e => setDarshanTitle(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5" /></label>
              <label className="block text-sm font-semibold">Caption / Message<textarea rows={3} maxLength={2000} value={darshanCaption} onChange={e => setDarshanCaption(e.target.value)} className="mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5" placeholder="Add a message for devotees alongside today’s darshan..." /></label>
              <label className="block text-sm font-semibold">Darshan photo *<input id="darshan-image" required type="file" accept="image/jpeg,image/png,image/webp" onChange={e => setDarshanFile(e.target.files?.[0] ?? null)} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 text-sm" /></label>
              {darshanError && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{darshanError}</p>}
              {darshanMessage && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-800">{darshanMessage}</p>}
              <button disabled={darshanBusy} className="rounded-lg bg-[var(--color-maroon)] px-5 py-3 font-semibold text-white disabled:opacity-60">{darshanBusy ? "Publishing..." : "Publish Daily Darshan"}</button>
            </form>
            <div className="mt-8">
              <h3 className="mb-3 font-bold text-[var(--color-maroon)]">Darshan updates ({darshanPosts.length})</h3>
              {darshanPosts.length === 0 ? <p className="text-sm text-gray-500">No Daily Darshan updates have been published yet.</p> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{darshanPosts.map(post => <article key={post.id} className="overflow-hidden rounded-xl border border-gray-200"><img src={post.image_url} alt={post.title} className="h-44 w-full object-cover" /><div className="p-3"><p className="font-semibold text-[var(--color-maroon)]">{post.title}</p><p className="mt-1 whitespace-pre-wrap text-sm text-gray-600">{post.caption}</p><p className="mt-2 text-xs text-gray-500">{post.darshan_date}</p><button onClick={() => void handleDeleteDarshan(post)} className="mt-3 rounded-md border border-red-200 px-3 py-1.5 text-sm font-semibold text-red-700">Delete update</button></div></article>)}</div>}
            </div>
          </section>
        )}

        {activeSection === "reviews" && <ClientReviewsAdmin adminEmail={adminEmail} />}

        {activeSection === "inquiries" && (
          <section className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-5 shadow-sm sm:p-7">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[var(--color-maroon)]">Website Inquiries</h2>
                <p className="mt-1 text-sm text-gray-600">Total inquiries: {inquiries.length}</p>
              </div>
              <button type="button" onClick={() => void loadInquiries()} disabled={inquiriesLoading} className="rounded-lg border border-[var(--color-maroon)] px-4 py-2 text-sm font-semibold text-[var(--color-maroon)] disabled:opacity-50">
                {inquiriesLoading ? "Loading..." : "Refresh"}
              </button>
            </div>

            {inquiriesError && <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{inquiriesError}</p>}
            {inquiriesLoading ? (
              <p className="py-6 text-sm text-gray-600">Loading inquiries...</p>
            ) : inquiries.length === 0 ? (
              <p className="rounded-lg border border-dashed p-6 text-sm text-gray-600">No inquiries have been received yet.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[750px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="bg-[var(--color-cream)] text-[var(--color-maroon)]">
                      <th className="border p-3">#</th>
                      <th className="border p-3">Name</th>
                      <th className="border p-3">Phone No.</th>
                      <th className="border p-3">Puja</th>
                      <th className="border p-3">Description</th>
                      <th className="border p-3">Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {inquiries.map((inquiry, index) => (
                      <tr key={inquiry.id} className="align-top hover:bg-gray-50">
                        <td className="border p-3">{index + 1}</td>
                        <td className="border p-3 font-medium">{inquiry.name}</td>
                        <td className="border p-3 whitespace-nowrap"><a href={`tel:${inquiry.phone}`} className="text-blue-700 underline">{inquiry.phone}</a></td>
                        <td className="border p-3">{inquiry.puja_type}</td>
                        <td className="border p-3 whitespace-pre-wrap">{inquiry.description || "—"}</td>
                        <td className="border p-3 whitespace-nowrap">{new Date(inquiry.created_at).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</td>
                      </tr>
                    ))}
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
