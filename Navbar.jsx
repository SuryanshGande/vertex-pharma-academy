"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function Navbar() {
  const { data: session, status } = useSession();

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
            <polygon
              points="12,2 21,7 21,17 12,22 3,17 3,7"
              fill="none"
              stroke="#157A72"
              strokeWidth="2"
            />
          </svg>
          <span className="font-display text-lg font-semibold tracking-tight text-ink">
            Vertex Pharma Academy
          </span>
        </Link>

        <div className="flex items-center gap-6">
          {status === "authenticated" ? (
            <>
              <Link href="/dashboard" className="text-sm font-medium text-ink hover:text-teal">
                Dashboard
              </Link>
              {session.user?.role === "admin" && (
                <Link href="/admin" className="text-sm font-medium text-ink hover:text-teal">
                  Admin
                </Link>
              )}
              <span className="hidden text-sm text-slate sm:inline">
                {session.user?.name}
              </span>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-sig border border-ink/15 px-4 py-2 text-sm font-medium text-ink transition hover:border-ink/30 hover:bg-ink/5"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm font-medium text-ink hover:text-teal">
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-sig bg-teal px-4 py-2 text-sm font-medium text-white transition hover:bg-teal-dark"
              >
                Create account
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}
