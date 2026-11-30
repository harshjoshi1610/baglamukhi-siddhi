"use client";

import { ChangeEvent, FormEvent, PointerEvent as ReactPointerEvent, useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp, GripVertical, Pin, PinOff } from "lucide-react";
import { createClient } from "../../../lib/supabase/client";
import { MAX_PINNED, PUJA_COLUMNS, sortRows, type PujaRow } from "../../../lib/pujas";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];
const BUCKET = "gallery";
const IMAGE_INPUT_ID = "puja-image";

async function fetchPujas() {
  const { data, error } = await createClient().from("pujas").select(PUJA_COLUMNS);
  return {
    rows: sortRows((data ?? []) as PujaRow[]),
    error: error ? `Pujas could not be loaded: ${error.message}. Run the latest supabase/schema.sql in Supabase.` : "",
  };
}

/** Readable id for links like /contact?puja=rudrabhishek-k3f9 (random end keeps it unique). */
function newPujaId(name: string): string {
  const base = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 50) || "puja";
  const suffix = Math.random().toString(36).slice(2, 6).padEnd(4, "0");
  return `${base}-${suffix}`;
}

function safeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, "-").slice(-80);
}

/** Turns database errors into something the Acharya can act on. */
function friendlyError(message: string): string {
  if (message.includes("Maximum 6")) return `Only ${MAX_PINNED} pujas can be pinned. Unpin one first.`;
  return message;
}

const inputClass = "mt-1 w-full rounded-lg border border-gray-300 px-3 py-2.5 font-normal outline-none focus:border-[var(--color-gold)]";
/** Where a puja is being dragged to, and where the ghost card is drawn. */
type DragState = {
  id: string;
  name: string;
  fromPinned: boolean;
  toPinned: boolean;
  index: number;
  indicatorTop: number;
  x: number;
  y: number;
  offsetX: number;
  offsetY: number;
  width: number;
};

const smallButton = "inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-sm font-semibold disabled:cursor-not-allowed disabled:opacity-40";

export default function PujasAdmin({ adminEmail }: { adminEmail: string }) {
  const [rows, setRows] = useState<PujaRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [editing, setEditing] = useState<PujaRow | null>(null);
  const [nameEn, setNameEn] = useState("");
  const [descEn, setDescEn] = useState("");
  const [nameHi, setNameHi] = useState("");
  const [descHi, setDescHi] = useState("");
  const [pinned, setPinned] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [removeImage, setRemoveImage] = useState(false);

  const pinnedRows = rows.filter((r) => r.pinned);
  const otherRows = rows.filter((r) => !r.pinned);
  const pinsFull = pinnedRows.length >= MAX_PINNED;

  const reload = useCallback(async () => {
    const result = await fetchPujas();
    setRows(result.rows);
    if (result.error) setError(result.error);
    setLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    (async () => {
      const result = await fetchPujas();
      if (!active) return;
      setRows(result.rows);
      if (result.error) setError(result.error);
      setLoading(false);
    })();
    return () => {
      active = false;
    };
  }, []);

  /** Confirms the session is still the admin before any change. */
  async function verifyAdmin(): Promise<boolean> {
    const { data: { user } } = await createClient().auth.getUser();
    if (!user || user.email?.toLowerCase() !== adminEmail.toLowerCase()) {
      setError("Your login has expired. Please log out and log in again.");
      return false;
    }
    return true;
  }

  function clearFileInput() {
    const input = document.getElementById(IMAGE_INPUT_ID) as HTMLInputElement | null;
    if (input) input.value = "";
  }

  function resetForm() {
    setEditing(null);
    setNameEn("");
    setDescEn("");
    setNameHi("");
    setDescHi("");
    setPinned(false);
    setFile(null);
    setRemoveImage(false);
    clearFileInput();
  }

  function startEdit(row: PujaRow) {
    setEditing(row);
    setNameEn(row.name_en);
    setDescEn(row.desc_en);
    setNameHi(row.name_hi);
    setDescHi(row.desc_hi);
    setPinned(row.pinned);
    setFile(null);
    setRemoveImage(false);
    setMessage("");
    setError("");
    clearFileInput();
    document.getElementById("puja-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    setError("");
    const selected = event.target.files?.[0] ?? null;
    if (!selected) { setFile(null); return; }
    if (!ACCEPTED_TYPES.includes(selected.type)) {
      setFile(null);
      event.target.value = "";
      setError("Please upload a JPG, PNG or WebP image.");
      return;
    }
    if (selected.size > MAX_IMAGE_BYTES) {
      setFile(null);
      event.target.value = "";
      setError("The image must be 5 MB or smaller.");
      return;
    }
    setFile(selected);
    setRemoveImage(false);
  }

  /** Sort number that puts a puja at the end of the pinned or the other list. */
  function endOfList(toPinned: boolean, exceptId?: string): number {
    const list = rows.filter((r) => r.pinned === toPinned && r.id !== exceptId);
    return list.reduce((max, r) => Math.max(max, r.sort_order), 0) + 10;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setMessage("");

    const cleanNameEn = nameEn.trim();
    if (!cleanNameEn) { setError("Please write the puja name in English."); return; }
    if (cleanNameEn.length > 120 || nameHi.trim().length > 120) { setError("A puja name can be at most 120 characters."); return; }
    if (descEn.trim().length > 600 || descHi.trim().length > 600) { setError("A description can be at most 600 characters."); return; }
    if (pinned && !editing?.pinned && pinsFull) { setError(`Only ${MAX_PINNED} pujas can be pinned. Unpin one first.`); return; }

    setBusy(true);
    const supabase = createClient();
    let uploadedPath: string | null = null;
    try {
      if (!(await verifyAdmin())) return;

      let imageUrl = editing?.image_url ?? null;
      let storagePath = editing?.storage_path ?? null;
      if (file) {
        uploadedPath = `pujas/${crypto.randomUUID()}-${safeFileName(file.name)}`;
        const { error: uploadError } = await supabase.storage.from(BUCKET).upload(uploadedPath, file, {
          contentType: file.type,
          upsert: false,
          cacheControl: "3600",
        });
        if (uploadError) { uploadedPath = null; setError(`Image upload failed: ${uploadError.message}`); return; }
        imageUrl = supabase.storage.from(BUCKET).getPublicUrl(uploadedPath).data.publicUrl;
        storagePath = uploadedPath;
      } else if (removeImage) {
        imageUrl = null;
        storagePath = null;
      }

      const fields = {
        name_en: cleanNameEn,
        name_hi: nameHi.trim(),
        desc_en: descEn.trim(),
        desc_hi: descHi.trim(),
        pinned,
        image_url: imageUrl,
        storage_path: storagePath,
        updated_at: new Date().toISOString(),
      };

      const { error: saveError } = editing
        ? await supabase.from("pujas").update({
            ...fields,
            // Moving between pinned and the other list puts it at the end.
            ...(editing.pinned !== pinned ? { sort_order: endOfList(pinned, editing.id) } : {}),
          }).eq("id", editing.id)
        : await supabase.from("pujas").insert({ ...fields, id: newPujaId(cleanNameEn), sort_order: endOfList(pinned) });

      if (saveError) {
        if (uploadedPath) await supabase.storage.from(BUCKET).remove([uploadedPath]);
        setError(`Puja could not be saved: ${friendlyError(saveError.message)}`);
        return;
      }

      // The old photo is no longer used once it is replaced or removed.
      const oldPath = editing?.storage_path;
      if (oldPath && oldPath !== storagePath) await supabase.storage.from(BUCKET).remove([oldPath]);

      setMessage(editing ? `"${cleanNameEn}" updated.` : `"${cleanNameEn}" added to the website.`);
      resetForm();
      await reload();
    } catch {
      if (uploadedPath) await supabase.storage.from(BUCKET).remove([uploadedPath]).catch(() => undefined);
      setError("Something went wrong. Check your internet connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  async function togglePin(row: PujaRow) {
    setError("");
    setMessage("");
    if (!row.pinned && pinsFull) { setError(`Only ${MAX_PINNED} pujas can be pinned. Unpin one first.`); return; }
    setBusy(true);
    try {
      if (!(await verifyAdmin())) return;
      const { error: pinError } = await createClient()
        .from("pujas")
        .update({ pinned: !row.pinned, sort_order: endOfList(!row.pinned, row.id), updated_at: new Date().toISOString() })
        .eq("id", row.id);
      if (pinError) { setError(friendlyError(pinError.message)); return; }
      setMessage(row.pinned ? `"${row.name_en}" unpinned.` : `"${row.name_en}" pinned.`);
      await reload();
    } finally {
      setBusy(false);
    }
  }

  /**
   * Saves a new position for a puja: `index` is its place in the target list
   * (pinned or other), counted without the puja itself. Moving into the other
   * list pins or unpins it.
   */
  async function saveOrder(row: PujaRow, toPinned: boolean, index: number) {
    const crossing = row.pinned !== toPinned;
    if (!crossing) {
      const current = rows.filter((r) => r.pinned === toPinned).findIndex((r) => r.id === row.id);
      if (current === index) return;
    }
    if (crossing && toPinned && pinsFull) {
      setMessage("");
      setError(`Only ${MAX_PINNED} pujas can be pinned. Unpin one first.`);
      return;
    }

    const ordered = rows.filter((r) => r.pinned === toPinned && r.id !== row.id);
    ordered.splice(Math.max(0, Math.min(index, ordered.length)), 0, { ...row, pinned: toPinned });
    const updates = ordered
      .map((r, i) => ({ id: r.id, sort_order: (i + 1) * 10, before: r.sort_order }))
      .filter((u) => u.id === row.id || u.sort_order !== u.before);
    const newOrder = new Map(updates.map((u) => [u.id, u.sort_order]));

    setError("");
    setMessage("");
    setBusy(true);
    // Show the new order straight away; the reload below confirms it.
    setRows((prev) => sortRows(prev.map((r) => {
      const sortOrder = newOrder.get(r.id);
      if (r.id === row.id) return { ...r, pinned: toPinned, sort_order: sortOrder ?? r.sort_order };
      return sortOrder === undefined ? r : { ...r, sort_order: sortOrder };
    })));

    try {
      if (!(await verifyAdmin())) { await reload(); return; }
      const supabase = createClient();
      // The moved puja first, so the database can check the pin limit.
      const { error: movedError } = await supabase
        .from("pujas")
        .update({
          pinned: toPinned,
          sort_order: newOrder.get(row.id),
          ...(crossing ? { updated_at: new Date().toISOString() } : {}),
        })
        .eq("id", row.id);
      if (movedError) {
        setError(friendlyError(movedError.message));
        await reload();
        return;
      }
      const results = await Promise.all(
        updates
          .filter((u) => u.id !== row.id)
          .map((u) => supabase.from("pujas").update({ sort_order: u.sort_order }).eq("id", u.id)),
      );
      const failed = results.find((r) => r.error);
      if (failed?.error) setError(`Order could not be saved: ${failed.error.message}`);
      else if (crossing) setMessage(toPinned ? `"${row.name_en}" pinned.` : `"${row.name_en}" unpinned.`);
      await reload();
    } catch {
      setError("Order could not be saved. Check your internet connection and try again.");
      await reload();
    } finally {
      setBusy(false);
    }
  }

  /** Moves a puja one place up or down within its own list (arrow buttons). */
  async function move(row: PujaRow, direction: -1 | 1) {
    const list = row.pinned ? pinnedRows : otherRows;
    const index = list.findIndex((r) => r.id === row.id);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= list.length) return;
    await saveOrder(row, row.pinned, target);
  }

  // ---- Drag and drop (mouse and touch), alongside the arrow buttons ----
  const listRefs = useRef<{ pinned: HTMLDivElement | null; other: HTMLDivElement | null }>({ pinned: null, other: null });
  const [drag, setDrag] = useState<DragState | null>(null);
  const dragRef = useRef<DragState | null>(null);
  const dropRef = useRef<(d: DragState) => void>(() => undefined);
  const dragging = drag !== null;

  function updateDrag(next: DragState | null) {
    dragRef.current = next;
    setDrag(next);
  }

  /** Works out which list and position the pointer is over. */
  function dropTarget(y: number, draggedId: string): Pick<DragState, "toPinned" | "index" | "indicatorTop"> {
    let best: { pinned: boolean; el: HTMLDivElement } | null = null;
    let bestDistance = Infinity;
    for (const pinnedList of [true, false]) {
      const el = listRefs.current[pinnedList ? "pinned" : "other"];
      if (!el) continue;
      const box = el.getBoundingClientRect();
      const distance = y < box.top ? box.top - y : y > box.bottom ? y - box.bottom : 0;
      if (distance < bestDistance) { bestDistance = distance; best = { pinned: pinnedList, el }; }
    }
    if (!best) return { toPinned: false, index: 0, indicatorTop: 0 };

    const zoneTop = best.el.getBoundingClientRect().top;
    const items = Array.from(best.el.querySelectorAll<HTMLElement>("[data-puja-id]")).filter((item) => item.dataset.pujaId !== draggedId);
    let index = items.findIndex((item) => {
      const box = item.getBoundingClientRect();
      return y < box.top + box.height / 2;
    });
    if (index === -1) index = items.length;
    const indicatorTop = items.length === 0
      ? 4
      : index < items.length
        ? items[index].getBoundingClientRect().top - zoneTop - 8
        : items[items.length - 1].getBoundingClientRect().bottom - zoneTop + 4;
    return { toPinned: best.pinned, index, indicatorTop };
  }

  function startDrag(event: ReactPointerEvent<HTMLButtonElement>, row: PujaRow) {
    if (busy || (event.pointerType === "mouse" && event.button !== 0)) return;
    event.preventDefault();
    const item = event.currentTarget.closest("li");
    if (!item) return;
    const box = item.getBoundingClientRect();
    updateDrag({
      id: row.id,
      name: row.name_en,
      fromPinned: row.pinned,
      ...dropTarget(event.clientY, row.id),
      x: event.clientX,
      y: event.clientY,
      offsetX: event.clientX - box.left,
      offsetY: event.clientY - box.top,
      width: box.width,
    });
  }

  // Always call the latest saveOrder when a drag ends.
  useEffect(() => {
    dropRef.current = (d: DragState) => {
      const row = rows.find((r) => r.id === d.id);
      if (row) void saveOrder(row, d.toPinned, d.index);
    };
  });

  useEffect(() => {
    if (!dragging) return;
    function onMove(event: PointerEvent) {
      const current = dragRef.current;
      if (!current) return;
      event.preventDefault();
      // Scroll the page when dragging near the top or bottom edge.
      if (event.clientY < 80) window.scrollBy(0, -14);
      else if (event.clientY > window.innerHeight - 80) window.scrollBy(0, 14);
      updateDrag({ ...current, x: event.clientX, y: event.clientY, ...dropTarget(event.clientY, current.id) });
    }
    function onUp() {
      const finished = dragRef.current;
      updateDrag(null);
      if (finished) dropRef.current(finished);
    }
    function onCancel() { updateDrag(null); }
    function onKey(event: KeyboardEvent) { if (event.key === "Escape") updateDrag(null); }

    window.addEventListener("pointermove", onMove, { passive: false });
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onCancel);
    window.addEventListener("keydown", onKey);
    // No text selection and a "grabbing" cursor everywhere while dragging.
    document.body.classList.add("select-none", "cursor-grabbing");
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onCancel);
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("select-none", "cursor-grabbing");
    };
  }, [dragging]);

  /** Dragging an unpinned puja into a full pinned list is not allowed. */
  const dropBlocked = drag !== null && drag.toPinned && !drag.fromPinned && pinsFull;

  async function handleDelete(row: PujaRow) {
    if (!window.confirm(`Delete "${row.name_en}" from the website? Old bookings for it will stay in the inquiry table.`)) return;
    setError("");
    setMessage("");
    setBusy(true);
    try {
      if (!(await verifyAdmin())) return;
      const supabase = createClient();
      const { error: deleteError } = await supabase.from("pujas").delete().eq("id", row.id);
      if (deleteError) { setError(`Puja could not be deleted: ${deleteError.message}`); return; }
      if (row.storage_path) {
        const { error: storageError } = await supabase.storage.from(BUCKET).remove([row.storage_path]);
        if (storageError) setError(`Puja deleted, but its photo could not be removed from storage: ${storageError.message}`);
      }
      if (editing?.id === row.id) resetForm();
      setMessage(`"${row.name_en}" deleted.`);
      await reload();
    } finally {
      setBusy(false);
    }
  }

  const pinLocked = !pinned && !editing?.pinned && pinsFull;
  const currentImage = editing?.image_url && !removeImage && !file ? editing.image_url : null;

  function renderList(title: string, list: PujaRow[], emptyText: string, listPinned: boolean) {
    const isDropZone = drag !== null && drag.toPinned === listPinned;
    return (
      <section className="mt-8">
        <h3 className="mb-3 text-lg font-bold text-[var(--color-maroon)]">{title}</h3>
        <div
          ref={(el) => { listRefs.current[listPinned ? "pinned" : "other"] = el; }}
          className={`relative rounded-xl transition-[outline-color] ${isDropZone ? `outline-2 outline-offset-4 outline-dashed ${dropBlocked ? "outline-red-400" : "outline-[var(--color-gold)]"}` : "outline-transparent"}`}
        >
          {isDropZone && (
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 z-10 h-1 rounded-full ${dropBlocked ? "bg-red-500" : "bg-[var(--color-maroon)]"}`}
              style={{ top: drag.indicatorTop }}
            />
          )}
        {list.length === 0 ? (
          <p className="rounded-xl border border-dashed border-[var(--color-gold)]/50 bg-white p-5 text-sm text-gray-600">{emptyText}</p>
        ) : (
          <ul className="space-y-3">
            {list.map((row, index) => (
              <li
                key={row.id}
                data-puja-id={row.id}
                className={`flex items-start gap-2 rounded-xl border bg-white p-4 transition-opacity sm:items-center ${drag?.id === row.id ? "opacity-40" : ""} ${editing?.id === row.id ? "border-[var(--color-maroon)]" : "border-[var(--color-gold)]/30"}`}
              >
                <button
                  type="button"
                  aria-label={`Drag ${row.name_en} to change its position`}
                  title="Drag to move"
                  disabled={busy}
                  onPointerDown={(e) => startDrag(e, row)}
                  className="-ml-2 flex h-11 w-8 shrink-0 cursor-grab touch-none items-center justify-center rounded-md text-gray-400 hover:bg-[var(--color-cream)] hover:text-[var(--color-maroon)] active:cursor-grabbing disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <GripVertical size={20} aria-hidden="true" />
                </button>
                <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                {row.pinned && (
                  row.image_url ? (
                    <img src={row.image_url} alt="" className="h-16 w-20 shrink-0 rounded-md object-cover" />
                  ) : (
                    <span className="flex h-16 w-20 shrink-0 items-center justify-center rounded-md border border-dashed border-gray-300 text-center text-xs text-gray-500">No photo</span>
                  )
                )}
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-[var(--color-maroon)]">{row.name_en}</p>
                  {row.name_hi && <p className="text-sm text-gray-700">{row.name_hi}</p>}
                  <p className="mt-1 line-clamp-2 text-sm text-gray-600">{row.desc_en || "No description"}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" aria-label={`Move ${row.name_en} up`} disabled={busy || index === 0} onClick={() => void move(row, -1)} className={`${smallButton} border-gray-300 text-gray-700`}>
                    <ArrowUp size={15} aria-hidden="true" />
                  </button>
                  <button type="button" aria-label={`Move ${row.name_en} down`} disabled={busy || index === list.length - 1} onClick={() => void move(row, 1)} className={`${smallButton} border-gray-300 text-gray-700`}>
                    <ArrowDown size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    disabled={busy || (!row.pinned && pinsFull)}
                    title={!row.pinned && pinsFull ? `Only ${MAX_PINNED} can be pinned` : undefined}
                    onClick={() => void togglePin(row)}
                    className={`${smallButton} border-[var(--color-gold)] text-[var(--color-maroon)]`}
                  >
                    {row.pinned ? <><PinOff size={15} aria-hidden="true" /> Unpin</> : <><Pin size={15} aria-hidden="true" /> Pin</>}
                  </button>
                  <button type="button" disabled={busy} onClick={() => startEdit(row)} className={`${smallButton} border-[var(--color-maroon)] text-[var(--color-maroon)]`}>Edit</button>
                  <button type="button" disabled={busy} onClick={() => void handleDelete(row)} className={`${smallButton} border-red-200 text-red-700`}>Delete</button>
                </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        </div>
      </section>
    );
  }

  return (
    <div>
      <section id="puja-form" className="rounded-2xl border border-[var(--color-gold)]/30 bg-white p-5 shadow-sm sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-[var(--color-maroon)]">{editing ? `Edit: ${editing.name_en}` : "Add a new puja"}</h2>
            <p className="mt-1 text-sm text-gray-600">
              Changes show on the Pujas page and in the booking form straight away. Maa Baglamukhi Hawan always stays at the top and is not edited here.
            </p>
          </div>
          <span className={`rounded-full px-3 py-1 text-sm font-bold ${pinsFull ? "bg-[var(--color-maroon)] text-white" : "bg-[var(--color-cream)] text-[var(--color-maroon)]"}`}>
            {pinnedRows.length} / {MAX_PINNED} pinned
          </span>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block text-sm font-semibold">Puja name (English) *
              <input required maxLength={120} value={nameEn} onChange={(e) => setNameEn(e.target.value)} className={inputClass} placeholder="Example: Rudrabhishek" />
            </label>
            <label className="block text-sm font-semibold">Puja name (Hindi)
              <input maxLength={120} value={nameHi} onChange={(e) => setNameHi(e.target.value)} className={inputClass} placeholder="उदाहरण: रुद्राभिषेक" />
            </label>
            <label className="block text-sm font-semibold">Short description (English)
              <textarea rows={3} maxLength={600} value={descEn} onChange={(e) => setDescEn(e.target.value)} className={inputClass} />
              <span className="mt-1 block text-right text-xs font-normal text-gray-500">{descEn.length}/600</span>
            </label>
            <label className="block text-sm font-semibold">Short description (Hindi)
              <textarea rows={3} maxLength={600} value={descHi} onChange={(e) => setDescHi(e.target.value)} className={inputClass} />
              <span className="mt-1 block text-right text-xs font-normal text-gray-500">{descHi.length}/600</span>
            </label>
          </div>
          <p className="-mt-1 text-xs text-gray-500">If the Hindi fields are left empty, the English text is shown on the Hindi website too.</p>

          <label className={`flex items-start gap-3 rounded-lg border p-3 ${pinLocked ? "border-gray-200 bg-gray-50 text-gray-500" : "border-[var(--color-gold)]/50"}`}>
            <input type="checkbox" checked={pinned} disabled={pinLocked} onChange={(e) => setPinned(e.target.checked)} className="mt-1 h-4 w-4" />
            <span className="text-sm">
              <span className="font-semibold">Pin this puja</span>
              <span className="block text-gray-600">
                {pinLocked
                  ? `${MAX_PINNED} pujas are already pinned. Unpin one to pin this.`
                  : "Pinned pujas are shown as large cards near the top of the Pujas page, with a photo."}
              </span>
            </span>
          </label>

          {pinned && (
            <div className="rounded-lg border border-[var(--color-gold)]/50 p-3">
              <label className="block text-sm font-semibold">Card photo (optional)
                <input id={IMAGE_INPUT_ID} type="file" accept="image/jpeg,image/png,image/webp" onChange={onFileChange} className="mt-1 block w-full rounded-lg border border-gray-300 p-2 text-sm file:mr-3 file:rounded-md file:border-0 file:bg-[var(--color-cream)] file:px-3 file:py-2" />
              </label>
              <p className="mt-1 text-xs text-gray-500">JPG, PNG or WebP, up to 5 MB. A landscape photo looks best; it is shown at 4:3.</p>
              {file && <p className="mt-2 text-sm text-gray-600">Selected: {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)</p>}
              {currentImage && (
                <div className="mt-3 flex items-center gap-3">
                  <img src={currentImage} alt="Current card photo" className="h-20 w-28 rounded-md object-cover" />
                  <button type="button" onClick={() => setRemoveImage(true)} className={`${smallButton} border-red-200 text-red-700`}>Remove photo</button>
                </div>
              )}
              {removeImage && <p className="mt-2 text-sm text-gray-600">The photo will be removed when you save. <button type="button" className="font-semibold underline" onClick={() => setRemoveImage(false)}>Undo</button></p>}
            </div>
          )}
          {!pinned && editing?.image_url && (
            <p className="text-xs text-gray-500">This puja has a saved photo. It is kept and will show again if you pin it.</p>
          )}

          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          {message && <p role="status" className="rounded-lg bg-green-50 p-3 text-sm text-green-800">{message}</p>}

          <div className="flex flex-wrap gap-3">
            <button disabled={busy} className="rounded-lg bg-[var(--color-maroon)] px-5 py-3 font-semibold text-white disabled:opacity-60">
              {busy ? "Saving..." : editing ? "Save changes" : "Add puja"}
            </button>
            {editing && (
              <button type="button" disabled={busy} onClick={() => { resetForm(); setMessage(""); setError(""); }} className="rounded-lg border border-gray-300 px-5 py-3 font-semibold text-gray-700">Cancel</button>
            )}
          </div>
        </form>
      </section>

      {loading ? (
        <p className="mt-8 text-sm text-gray-600">Loading pujas...</p>
      ) : (
        <>
          <p className="mt-8 flex items-center gap-2 rounded-lg bg-white/70 px-4 py-3 text-sm text-gray-700">
            <GripVertical size={18} className="shrink-0 text-[var(--color-maroon)]" aria-hidden="true" />
            Drag a puja by its handle to change the order, or drag it between the two lists to pin or unpin it. The arrow buttons work too.
          </p>
          {renderList(
            `Pinned pujas (${pinnedRows.length}/${MAX_PINNED}): shown as cards, in this order`,
            pinnedRows,
            "No pujas are pinned. Drag a puja here, or press Pin, to show it as a card on the Pujas page.",
            true,
          )}
          {renderList(
            `Other pujas (${otherRows.length}): shown in the list below the cards`,
            otherRows,
            "No other pujas. Drag a puja here to unpin it.",
            false,
          )}
        </>
      )}

      {drag && (
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed z-50 flex items-center gap-2 rounded-xl border-2 bg-white p-4 font-bold text-[var(--color-maroon)] shadow-2xl ${dropBlocked ? "border-red-400" : "border-[var(--color-maroon)]"}`}
          style={{ left: drag.x - drag.offsetX, top: drag.y - drag.offsetY, width: drag.width, transform: "rotate(-1deg)" }}
        >
          <GripVertical size={20} className="shrink-0 text-gray-400" />
          <span className="truncate">{drag.name}</span>
          {dropBlocked && <span className="ml-auto shrink-0 text-xs font-semibold text-red-700">Pinned list is full ({MAX_PINNED})</span>}
        </div>
      )}
    </div>
  );
}