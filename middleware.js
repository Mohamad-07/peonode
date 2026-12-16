import { NextResponse } from "next/server";

/**
 * Domain migration: rankstack.dev -> peonode.com
 *
 * Fires only when the request actually arrives on a retired host, so it can
 * never trigger on peonode.com (no redirect loop, no redirect back to the old
 * domain). Path and query string are preserved, so every legacy URL lands on
 * its exact equivalent on the new domain in a single hop.
 *
 * The canonical host-level 301 (DNS / CDN / hosting provider) is still the
 * primary mechanism — this middleware is the in-app safety net for traffic
 * that reaches the deployment on the old host.
 */
const RETIRED_HOSTS = new Set(["rankstack.dev", "www.rankstack.dev"]);
const CANONICAL_ORIGIN = "https://peonode.com";

/**
 * Legacy path redirects that must be case-SENSITIVE.
 *
 * next.config redirects() match paths case-insensitively, so the old
 * uppercase JetHost slug rule (source == destination modulo case) turned
 * into an infinite self-308 that made the canonical article unreachable.
 * Exact string comparison here only fires for the retired spelling and
 * leaves the lowercase canonical URL untouched.
 */
const LEGACY_PATH_REDIRECTS = new Map([
  [
    "/blogs/JetHost-review-can-it-really-beat-bluehost-hostinger",
    "/blogs/jethost-review-can-it-really-beat-bluehost-hostinger",
  ],
]);

export default function middleware(request) {
  try {
    const legacyTarget = LEGACY_PATH_REDIRECTS.get(request.nextUrl.pathname);
    if (legacyTarget) {
      const legacyUrl = request.nextUrl.clone();
      legacyUrl.pathname = legacyTarget;
      const status =
        request.method === "GET" || request.method === "HEAD" ? 301 : 308;
      return NextResponse.redirect(legacyUrl, status);
    }

    const headerHost = (request.headers.get("host") || "")
      .split(":")[0]
      .trim()
      .toLowerCase();
    const urlHost = (request.nextUrl.hostname || "").trim().toLowerCase();

    const isRetired = RETIRED_HOSTS.has(headerHost) || RETIRED_HOSTS.has(urlHost);
    if (!isRetired) return NextResponse.next();

    const url = request.nextUrl.clone();
    url.protocol = "https:";
    url.host = "peonode.com";
    url.port = "";

    // 301 for reads (preserves SEO signals); 308 for anything with a body so
    // POST/PUT/DELETE requests keep their method instead of degrading to GET.
    const status = request.method === "GET" || request.method === "HEAD" ? 301 : 308;
    return NextResponse.redirect(url, status);
  } catch {
    // Never let a redirect problem take the site down.
    return NextResponse.next();
  }
}

export const config = {
  // Hashed, immutable build assets are re-requested from the new host once the
  // document itself redirects; skipping them keeps middleware off that path.
  matcher: ["/((?!_next/static|_next/image).*)"],
};
