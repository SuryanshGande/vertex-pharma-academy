# Vertex Pharma Academy

An internal learning platform for pharma teams: AI in drug discovery, Python for drug
discovery, cheminformatics, bioinformatics, statistics, regulatory/GxP compliance, data
privacy, and mandatory lab safety training — each course built around a specific skill
your team can apply at their workstation the same week.

Built with Next.js 14 (App Router), NextAuth, Prisma, and Tailwind. Ready to deploy to
Vercel.

## What's included

- **Public marketing homepage** (`/`) — course catalogue, no login required.
- **Signup** (`/signup`) and **Login** (`/login`) pages.
- **Admin dashboard** (`/admin`) — a company admin (e.g. an L&D lead or manager) can see
  every registered learner, their per-course completion percentage, and overall progress
  in one table, plus a one-click CSV export for compliance reporting. Gated to admin
  accounts only.
- **Guarded dashboard** (`/dashboard`) and **guarded course pages** (`/courses/[slug]`) —
  protected both by `middleware.js` (server-side redirect before any HTML renders) and a
  second server-side session check on the page itself. There is no client-side-only gate
  to bypass by viewing source or disabling JavaScript.
- **8 courses, 27 modules** covering AI in drug discovery, Python for drug discovery,
  cheminformatics, bioinformatics/genomics, data science & statistics for pharma,
  regulatory & GxP compliance, data privacy, and mandatory lab safety & precautions.
  Every module includes an "At your workstation" callout connecting the concept to a
  concrete daily task, plus a scored quiz.
- **Per-user progress tracking**, stored in a database and shown as a hexagon progress
  ring on every course card and course page — not just a generic completion checkbox.
- Content lives entirely in `lib/courses.js` — add, edit, or reorder courses/modules/quiz
  questions there; nothing else needs to change.

## How the login guard actually works

1. `middleware.js` runs on the server for every request to `/dashboard`, `/courses/*`,
   and `/api/progress/*`. If there's no valid, signed session cookie, the request is
   redirected to `/login` **before** any page HTML or JS is generated — the protected
   content is never sent to the browser, so there's nothing to find in "view source."
2. Sessions are signed JWTs in an `httpOnly` cookie (`lib/auth.js`), so client-side
   JavaScript can't read or forge them.
3. Passwords are hashed with bcrypt server-side (`app/api/register/route.js`) before
   ever touching the database — plaintext passwords are never stored.
4. Every guarded page (`app/dashboard/page.js`, `app/courses/[slug]/page.js`) and every
   guarded API route (`app/api/progress/route.js`) does its own `getServerSession` check
   too, so the guard doesn't rely on middleware alone.

## Running locally

You'll need a Postgres database — the easiest zero-setup option is a free one from
[neon.tech](https://neon.tech) or [supabase.com](https://supabase.com); grab the
connection string they give you.

```bash
npm install
cp .env.example .env
# paste your Postgres connection string into DATABASE_URL in .env
# generate a real secret:
openssl rand -base64 32   # paste into NEXTAUTH_SECRET in .env

npx prisma db push
npm run dev
```

Visit `http://localhost:3000`, create an account, and log in.

## Deploying to Vercel

1. Push this project to a GitHub repo and import it in Vercel (make sure the repo's
   **root** is this project's folder — i.e. `package.json` sits at the repo root, not
   nested inside another folder. If it is nested, set Vercel → Project Settings →
   General → **Root Directory** to that folder's name).
2. Set up a database — SQLite isn't an option here since Vercel's serverless functions
   have no persistent filesystem. Pick one:
   - **Vercel Postgres** — in your Vercel project, go to Storage → Create Database →
     Postgres. Vercel wires up `DATABASE_URL` for you automatically.
   - **Neon** (neon.tech) or **Supabase** (supabase.com) — copy the connection string
     into `DATABASE_URL` yourself (step 3).
3. In Vercel → Project Settings → Environment Variables, add (if not already set by
   step 2):
   - `DATABASE_URL` — your Postgres connection string
   - `NEXTAUTH_SECRET` — a long random string (`openssl rand -base64 32`)
   - `NEXTAUTH_URL` — your production URL, e.g. `https://academy.yourcompany.com`
4. Deploy. The build script (`npm run build`) runs `prisma generate` and
   `prisma db push` automatically, so your database tables are created on first deploy —
   no separate migration step needed.

## Granting admin access

Admin status (access to `/admin`) is controlled by the `ADMIN_EMAILS` environment
variable — a comma-separated list of email addresses:

```
ADMIN_EMAILS="dad@yourcompany.com,lnd-lead@yourcompany.com"
```

Add or update this in Vercel → Project Settings → Environment Variables, redeploy (or
just wait for the env var to propagate), and have that person log out and log back in.
No code change, database edit, or manual role flag needed — this makes it simple to
grant a new manager admin access at any company you deploy this to.

The admin dashboard shows, per learner: department, per-course completion percentage,
and an overall average — plus a "Download CSV" button for compliance reporting (e.g.
confirming everyone has completed the mandatory Lab Safety & Precautions course).

## Adding or editing courses

Everything lives in `lib/courses.js` as a plain array. Each course has:

```js
{
  slug: "url-friendly-id",
  title: "Course Title",
  category: "AI & Machine Learning", // groups courses on the homepage
  level: "Foundation",
  minutes: 90,
  tagline: "One-line hook",
  summary: "Card description",
  modules: [
    {
      id: "unique-id",
      title: "Module title",
      content: "Body text. Use **bold** and ```python\ncode blocks\n``` freely.",
      onTheJob: "One sentence: what to do differently at work because of this.",
      quiz: [
        { q: "Question text?", options: ["A", "B", "C", "D"], answer: 1 },
      ],
    },
  ],
}
```

Progress percentage is calculated automatically from modules completed — no extra
wiring needed when you add a course.

## Selling this to other pharma companies

Each company should get its own deployment (own database, own users) so employee
progress data never crosses company lines — duplicate this repo per customer, or add a
`companyId` field to `User`/`Progress` if you want true multi-tenant isolation in one
deployment. The course content in `lib/courses.js` is intentionally company-agnostic so
it can ship as-is to any pharma customer, with room to add company-specific SOP or
safety modules per client.
