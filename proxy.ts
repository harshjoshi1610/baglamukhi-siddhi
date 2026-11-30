import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import type { CookieOptions } from "@supabase/ssr";
import { langFromPath } from "./lib/i18n";

/** Header the root layout reads to render <html lang="hi"> on Hindi pages. */
export const LANG_HEADER = "x-site-lang";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Tell the root layout which language this page is in.
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LANG_HEADER, langFromPath(pathname));
  const next = () => NextResponse.next({ request: { headers: requestHeaders } });

  if (!pathname.startsWith("/pandit")) return next();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const isDashboard = pathname.startsWith("/pandit/dashboard");

  // Allow the dashboard's setup message to render until Supabase is configured.
  // Once configured, every dashboard request validates the session server-side.
  if (!url || !key) return next();

  let response = next();
  const supabase = createServerClient(url, key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        // Pass the refreshed session cookies on to the page as well.
        requestHeaders.set("cookie", request.cookies.toString());
        response = next();
        cookiesToSet.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const { data: { user } } = await supabase.auth.getUser();
  if (isDashboard && !user) {
    const loginUrl = new URL("/pandit/login", request.url);
    return NextResponse.redirect(loginUrl);
  }

  return response;
}

export const config = {
  // Every page, but not API routes, Next.js internals or static files.
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|jfif|gif|webp|ico|txt|xml)$).*)"],
};
