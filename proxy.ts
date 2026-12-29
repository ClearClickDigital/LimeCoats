import { NextResponse, type NextRequest } from "next/server";

/**
 * Request middleware — Next.js 16 replacement for the request middleware in
 * the original src/start.ts (createStart + createCsrfMiddleware).
 *
 * 1. CSRF guard (equivalent of createCsrfMiddleware): any state-changing
 *    request (POST/PUT/PATCH/DELETE — e.g. a Server Action or Route Handler)
 *    whose Origin does not match the Host is rejected with 403. Safe,
 *    read-only navigation requests are never blocked, and the footer enquiry
 *    form is a client-side mailto: hand-off, not a POST.
 * 2. Baseline security headers on document responses. No visual/behavioural
 *    change to the pages themselves.
 *
 * (The error middleware from start.ts is replaced by app/error.tsx,
 * app/global-error.tsx and instrumentation.ts `onRequestError`.)
 */

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function isSameOrigin(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  // Non-browser clients (curl, server-to-server) send no Origin header; there
  // is no ambient browser session to abuse, so let them through.
  if (!origin) return true;

  const forwardedHost = request.headers.get("x-forwarded-host");
  const host = (forwardedHost ?? request.headers.get("host") ?? "").split(",")[0]?.trim();
  if (!host) return false;

  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export function proxy(request: NextRequest) {
  if (MUTATING_METHODS.has(request.method) && !isSameOrigin(request)) {
    return new NextResponse("Cross-site request blocked", {
      status: 403,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  }

  const response = NextResponse.next();
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("X-Frame-Options", "SAMEORIGIN");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  return response;
}

export const config = {
  // Skip static files and generated assets; everything else (pages, metadata
  // routes, Server Actions posted to page routes) passes through the proxy.
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|favicon.png|assets/|og/|robots.txt|sitemap.xml).*)",
  ],
};
