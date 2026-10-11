import { NextRequest, NextResponse } from "next/server";
import { createClient } from "../../../lib/supabase/server";

export const runtime = "nodejs";

// GET: Fetch inquiries for the authorized Pandit admin only.
export async function GET() {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    const adminEmail = process.env.PANDIT_ADMIN_EMAIL?.toLowerCase();

    if (
      authError ||
      !user ||
      !adminEmail ||
      user.email?.toLowerCase() !== adminEmail
    ) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceKey) {
      return NextResponse.json(
        { error: "Server configuration incomplete" },
        { status: 500 }
      );
    }

    const response = await fetch(
      `${supabaseUrl}/rest/v1/havan_bookings?select=id,name,phone,puja_type,description,created_at&order=created_at.desc`,
      {
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error("Inquiry fetch failed:", response.status);
      return NextResponse.json(
        { error: "Could not load inquiries" },
        { status: 500 }
      );
    }

    const inquiries = await response.json();
    return NextResponse.json({ inquiries });
  } catch (error) {
    console.error("Inquiry fetch error:", error);
    return NextResponse.json(
      { error: "Could not load inquiries" },
      { status: 500 }
    );
  }
}

// POST: Save a new inquiry. Existing booking flow is preserved.
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const name =
      typeof body.name === "string" ? body.name.trim() : "";
    const phone =
      typeof body.phone === "string" ? body.phone.trim() : "";
    const normalizedPhone = phone.replace(/[\s-]/g, "");
const indianMobile = /^(?:\+91)?[6-9]\d{9}$/;

if (!indianMobile.test(normalizedPhone)) {
  return NextResponse.json(
    { error: "Please enter a valid mobile number." },
    { status: 400 }
  );
}
    const pujaType =
      typeof body.pujaType === "string" ? body.pujaType.trim() : "";
    const description =
      typeof body.description === "string"
        ? body.description.trim()
        : "";

    if (
      !name ||
      name.length > 100 ||
      !phone ||
      phone.length > 20 ||
      !pujaType ||
      pujaType.length > 200 ||
      description.length > 2000
    ) {
      return NextResponse.json(
        { error: "Please check the booking details." },
        { status: 400 }
      );
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

    if (!supabaseUrl || !serviceKey) {
      console.error("Booking API configuration is incomplete.");
      return NextResponse.json(
        { error: "Booking service is not configured." },
        { status: 500 }
      );
    }

    const response = await fetch(
      `${supabaseUrl}/rest/v1/havan_bookings`,
      {
        method: "POST",
        headers: {
          apikey: serviceKey,
          Authorization: `Bearer ${serviceKey}`,
          "Content-Type": "application/json",
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          name,
          phone,
          puja_type: pujaType,
          description: description || null,
        }),
        cache: "no-store",
      }
    );

    if (!response.ok) {
      console.error("Booking save failed:", response.status);
      return NextResponse.json(
        { error: "Could not save the inquiry." },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { success: true },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid booking request." },
      { status: 400 }
    );
  }
}