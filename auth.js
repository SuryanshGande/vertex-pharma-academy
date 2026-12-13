import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prisma } from "./prisma";

// ─────────────────────────────────────────────────────────────────────────
// This is the guarded-login core.
//
// The login/signup pages themselves are just forms — the actual gate is
// here and in middleware.js. Passwords are hashed with bcrypt and never
// stored or transmitted in plain text. The session is a signed, httpOnly
// JWT cookie: it cannot be read or forged by viewing page source or by
// editing client-side JS, because the browser never has access to the
// cookie's contents (httpOnly) and the signature is verified server-side
// with NEXTAUTH_SECRET, which never ships to the client.
// ─────────────────────────────────────────────────────────────────────────

export const authOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const normalizedEmail = credentials.email.toLowerCase().trim();
        const user = await prisma.user.findUnique({
          where: { email: normalizedEmail },
        });
        if (!user) return null;

        const valid = await bcrypt.compare(credentials.password, user.passwordHash);
        if (!valid) return null;

        // Admin status is derived from ADMIN_EMAILS (comma-separated) rather
        // than only trusting the stored role — this means promoting someone
        // to admin is a one-line env var change + re-login, no DB edit or
        // redeploy of code required.
        const adminEmails = (process.env.ADMIN_EMAILS || "")
          .split(",")
          .map((e) => e.trim().toLowerCase())
          .filter(Boolean);
        const role = adminEmails.includes(normalizedEmail) ? "admin" : user.role;

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role,
          department: user.department,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  cookies: {
    sessionToken: {
      name:
        process.env.NODE_ENV === "production"
          ? "__Host-vpa-session"
          : "vpa-session",
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: process.env.NODE_ENV === "production",
      },
    },
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.department = user.department;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.department = token.department;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
