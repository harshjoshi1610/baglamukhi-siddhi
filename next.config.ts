import type { NextConfig } from "next";
import { publicGalleryPattern } from "./lib/public-images";

const isDev = process.env.NODE_ENV !== "production";

// Only allow loading data/images from this project's own Supabase.
function supabaseOrigin(): string {
  try {
    return new URL(process.env.NEXT_PUBLIC_SUPABASE_URL ?? "").origin;
  } catch {
    return "https://*.supabase.co";
  }
}

const supabase = supabaseOrigin();
const supabaseWs = supabase.replace(/^https:/, "wss:");
const googleAnalytics = "https://www.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com";

const contentSecurityPolicy = [
  "default-src 'self'",
  // 'unsafe-inline' is needed for Next.js inline bootstrap scripts and the GA snippet without nonces.
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${supabase} ${googleAnalytics}`,
  "font-src 'self'",
  `connect-src 'self' ${supabase} ${supabaseWs} ${googleAnalytics}${isDev ? " ws: http://localhost:*" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ...(isDev ? [] : [{ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" }]),
];

const privateHeaders = [
  { key: "Cache-Control", value: "no-store" },
  { key: "X-Robots-Tag", value: "noindex, nofollow" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  trailingSlash: false,
  images: {
    // Prefer AVIF for smaller transfers, with WebP for compatible fallback.
    formats: ["image/avif", "image/webp"],
    qualities: [55, 65, 75],
    // A 17rem mobile shrine needs 476px at 1.75x and 544px at 2x.
    imageSizes: [32, 48, 64, 96, 128, 256, 384, 480, 560],
    remotePatterns: [publicGalleryPattern()].filter((pattern) => pattern !== undefined),
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/pandit/:path*", headers: privateHeaders },
      { source: "/auth/:path*", headers: privateHeaders },
      { source: "/api/:path*", headers: privateHeaders },
    ];
  },
};

export default nextConfig;
