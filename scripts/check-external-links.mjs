/**
 * Prevent accidental hard-coded outbound links to unreviewed websites.
 *
 * This checks application/runtime source only. It does not crawl third-party
 * content, visitor-submitted URLs, or values stored outside this repository.
 * Any newly required external host must be reviewed and added deliberately.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative, resolve } from "node:path";

const roots = [
  resolve("app"),
  resolve("lib"),
  resolve("next.config.ts"),
  resolve("proxy.ts"),
];

const allowedHosts = [
  "baglamukhihawangurujii.com", // This website's own production domain
  "instagram.com",              // The practice's official social profile
  "facebook.com",               // The practice's official social profile and Meta APIs
  "fbsbx.com",                  // Meta-hosted media used by the WhatsApp webhook
  "whatsapp.com",               // WhatsApp click-to-chat
  "wa.me",                      // WhatsApp short links used by the admin inquiry table
  "googletagmanager.com",       // Google Analytics loader
  "google-analytics.com",       // Google Analytics
  "analytics.google.com",       // Google Analytics
  "support.google.com",         // Privacy-policy reference for Google Analytics
  "schema.org",                 // JSON-LD vocabulary identifier; not a user navigation link
  "supabase.co",                // Supabase project/API host
  "localhost",                  // Local development-only services in Next.js configuration
];

const sourceExtensions = new Set([".ts", ".tsx", ".js", ".jsx", ".mjs"]);
const urlPattern = /https?:\/\/([^\s"'\x60<>)}\]]+)/g;
const violations = [];

function collectFiles(path) {
  let info;
  try {
    info = statSync(path);
  } catch {
    return [];
  }

  if (info.isFile()) {
    return sourceExtensions.has(extname(path)) ? [path] : [];
  }

  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    if (entry.name === "node_modules" || entry.name === ".next" || entry.name === ".git") return [];
    const child = join(path, entry.name);
    return entry.isDirectory() ? collectFiles(child) : collectFiles(child);
  });
}

const files = roots.flatMap(collectFiles);

for (const file of files) {
  const source = readFileSync(file, "utf8");
  for (const match of source.matchAll(urlPattern)) {
    const rawHost = match[1].split(/[/:?#{$]/, 1)[0].replace(/^\*\./, "").toLowerCase();
    const host = rawHost.replace(/\.$/, "");
    const approved = allowedHosts.some((domain) => host === domain || host.endsWith(`.${domain}`));

    if (!approved) {
      const before = source.slice(0, match.index);
      const line = before.split("\n").length;
      violations.push(`${relative(process.cwd(), file)}:${line} -> https?://${rawHost}`);
    }
  }
}

if (violations.length > 0) {
  console.error("Unapproved external URL host(s) found in application source:");
  for (const violation of violations) console.error(`  - ${violation}`);
  console.error("\nReview the destination. Add a host to the allowlist only if it is a verified, necessary service.");
  process.exitCode = 1;
} else {
  console.log(`External-link audit passed: ${files.length} source files scanned; all literal URL hosts are approved.`);
}
