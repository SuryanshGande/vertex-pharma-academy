import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

// ─────────────────────────────────────────────────────────────────────────
// Why this can't be "seen through the HTML":
// Middleware runs on Vercel's edge/server BEFORE any page is rendered or
// sent to the browser. If there's no valid, signed session cookie, the
// protected page's HTML/JS is never generated or transmitted at all — the
// browser gets a redirect response instead. There is no client-side check
// to disable, no HTML comment to read, and no JS to patch around, because
// the gated content never leaves the server in the unauthenticated case.
// ─────────────────────────────────────────────────────────────────────────

export default withAuth(
  function middleware(req) {
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
    pages: {
      signIn: "/login",
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/courses/:path*", "/api/progress/:path*", "/admin/:path*", "/api/admin/:path*"],
};
