import { NextRequest, NextResponse } from "next/server";
import { revalidateTag } from "next/cache";

export const runtime = "nodejs";

const GRAPH_VERSION = process.env.WHATSAPP_GRAPH_VERSION || "v23.0";
const MAX_BYTES = 5 * 1024 * 1024;
const MIME_EXT: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

// Meta calls GET to verify the webhook during setup.
export async function GET(request: NextRequest) {
  const url = new URL(request.url);
  const mode = url.searchParams.get("hub.mode");
  const token = url.searchParams.get("hub.verify_token");
  const challenge = url.searchParams.get("hub.challenge");
  const expected = process.env.WHATSAPP_VERIFY_TOKEN;
  if (mode === "subscribe" && expected && token === expected && challenge) {
    return new Response(challenge, { status: 200, headers: { "content-type": "text/plain" } });
  }
  return NextResponse.json({ error: "Webhook verification failed" }, { status: 403 });
}

export async function POST(request: NextRequest) {
  const appSecret = process.env.WHATSAPP_APP_SECRET;
  const signature = request.headers.get("x-hub-signature-256");
  const rawBody = await request.text();
  // Reject forged webhook requests. Configure the Meta App Secret server-side.
  if (!appSecret || !signature || !(await verifySignature(rawBody, appSecret, signature))) {
    return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
  }

  type WebhookPayload = {
    object?: string;
    entry?: Array<{ changes?: Array<{ value?: { messages?: Array<{ id?: string; from?: string; type?: string; image?: { id?: string; mime_type?: string } }> } }> }>;
  };
  let payload: WebhookPayload;
  try { payload = JSON.parse(rawBody); } catch { return NextResponse.json({ error: "Invalid JSON" }, { status: 400 }); }
  if (payload?.object !== "whatsapp_business_account") return NextResponse.json({ received: true });

  const value = payload?.entry?.[0]?.changes?.[0]?.value;
  const message = value?.messages?.[0];
  if (!message || message.type !== "image") return NextResponse.json({ received: true });

  const sender = String(message.from || "").replace(/\D/g, "");
  const allowedSender = String(process.env.WHATSAPP_ALLOWED_SENDER || "").replace(/\D/g, "");
  if (!allowedSender || sender !== allowedSender) {
    console.warn("WhatsApp image ignored: sender is not allowlisted.");
    return NextResponse.json({ received: true, ignored: true });
  }

  const imageId = message.image?.id;
  const mimeType = String(message.image?.mime_type || "").split(";")[0].toLowerCase();
  if (!imageId || !MIME_EXT[mimeType]) return NextResponse.json({ received: true, ignored: true });

  try {
    const accessToken = process.env.WHATSAPP_ACCESS_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!accessToken || !phoneNumberId || !supabaseUrl || !serviceKey) {
      console.error("WhatsApp webhook server configuration is incomplete.");
      return NextResponse.json({ error: "Server configuration incomplete" }, { status: 500 });
    }

    const mediaMetaResponse = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${imageId}`, {
      headers: { Authorization: `Bearer ${accessToken}` }, cache: "no-store",
    });
    if (!mediaMetaResponse.ok) throw new Error(`Meta media lookup failed (${mediaMetaResponse.status})`);
    const mediaMeta = await mediaMetaResponse.json();
    const mediaUrl = String(mediaMeta.url || "");
    if (!mediaUrl.startsWith("https://lookaside.fbsbx.com/") && !mediaUrl.startsWith("https://lookaside.facebook.com/")) {
      throw new Error("Unexpected media URL host");
    }
    const mediaResponse = await fetch(mediaUrl, { headers: { Authorization: `Bearer ${accessToken}` }, cache: "no-store" });
    if (!mediaResponse.ok) throw new Error(`Meta media download failed (${mediaResponse.status})`);
    const bytes = await mediaResponse.arrayBuffer();
    if (bytes.byteLength < 1 || bytes.byteLength > MAX_BYTES) throw new Error("Image must be 5 MB or smaller");

    const safeMessageId = String(message.id || crypto.randomUUID()).replace(/[^a-zA-Z0-9_-]/g, "");
    const storagePath = `darshan/whatsapp-${safeMessageId}.${MIME_EXT[mimeType]}`;
    const uploadResponse = await fetch(`${supabaseUrl}/storage/v1/object/gallery/${storagePath}`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${serviceKey}`,
        apikey: serviceKey,
        "Content-Type": mimeType,
        "x-upsert": "false",
      }, body: bytes,
    });
    if (!uploadResponse.ok) {
      // Meta can retry webhook delivery; a prior successful delivery may already have stored it.
      if (uploadResponse.status === 409) return NextResponse.json({ received: true, duplicate: true });
      throw new Error(`Supabase image upload failed (${uploadResponse.status})`);
    }

    const imageUrl = `${supabaseUrl}/storage/v1/object/public/gallery/${storagePath}`;
    const date = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date());
    const dbResponse = await fetch(`${supabaseUrl}/rest/v1/daily_darshan`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${serviceKey}`,
        apikey: serviceKey,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ title: "Daily Darshan via WhatsApp", caption: "Jai Maa Baglamukhi 🙏", image_url: imageUrl, storage_path: storagePath, darshan_date: date }),
    });
    if (!dbResponse.ok) {
      await fetch(`${supabaseUrl}/storage/v1/object/gallery/${storagePath}`, { method: "DELETE", headers: { Authorization: `Bearer ${serviceKey}`, apikey: serviceKey } });
      throw new Error(`Supabase Daily Darshan save failed (${dbResponse.status})`);
    }
    // The database row is now readable by both language versions of the homepage.
    revalidateTag("daily-darshan", { expire: 0 });
    return NextResponse.json({ received: true, published: true });
  } catch (error) {
    console.error("WhatsApp Daily Darshan processing failed:", error instanceof Error ? error.message : "unknown error");
    return NextResponse.json({ error: "Image processing failed" }, { status: 500 });
  }
}

async function verifySignature(body: string, secret: string, signature: string): Promise<boolean> {
  if (!signature.startsWith("sha256=")) return false;
  const crypto = await import("node:crypto");
  const expected = `sha256=${crypto.createHmac("sha256", secret).update(body).digest("hex")}`;
  const a = Buffer.from(expected);
  const b = Buffer.from(signature);
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
