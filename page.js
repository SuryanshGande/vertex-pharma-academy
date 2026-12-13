import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { courses } from "@/lib/courses";
import Navbar from "@/components/Navbar";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");
  if (session.user.role !== "admin") redirect("/dashboard");

  const users = await prisma.user.findMany({
    orderBy: { createdAt: "asc" },
    include: { progress: true },
  });

  const totalLearners = users.length;

  const overallAvg = totalLearners
    ? Math.round(
        users.reduce((sum, u) => {
          const perCourse = courses.map(
            (c) => u.progress.find((p) => p.courseSlug === c.slug)?.percent || 0
          );
          const avg = perCourse.reduce((a, b) => a + b, 0) / courses.length;
          return sum + avg;
        }, 0) / totalLearners
      )
    : 0;

  const safetySlug = "lab-safety-precautions";
  const safetyCompliant = users.filter(
    (u) => (u.progress.find((p) => p.courseSlug === safetySlug)?.percent || 0) >= 100
  ).length;

  return (
    <div className="min-h-screen bg-paper">
      <Navbar />
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-wide text-teal-dark">
              Admin
            </span>
            <h1 className="mt-1 font-display text-3xl font-semibold text-ink">
              Team learning overview
            </h1>
          </div>
          <a
            href="/api/admin/export"
            className="rounded-sig border border-ink/15 px-4 py-2.5 text-sm font-medium text-ink transition hover:border-ink/30 hover:bg-ink/5"
          >
            Download CSV
          </a>
        </div>

        {/* Summary stats */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <StatCard label="Registered learners" value={totalLearners} />
          <StatCard label="Average completion across all courses" value={`${overallAvg}%`} />
          <StatCard
            label="Safety & Precautions compliance"
            value={`${safetyCompliant}/${totalLearners}`}
            accent={safetyCompliant < totalLearners ? "amber" : "teal"}
          />
        </div>

        {/* Per-user, per-course table */}
        <div className="mt-10 overflow-x-auto rounded-sig border border-ink/10 bg-white">
          <table className="w-full min-w-[900px] text-left text-sm">
            <thead>
              <tr className="border-b border-ink/10 bg-ink/[0.03] text-xs uppercase tracking-wide text-slate">
                <th className="px-4 py-3 font-semibold">Learner</th>
                <th className="px-4 py-3 font-semibold">Department</th>
                {courses.map((c) => (
                  <th key={c.slug} className="px-4 py-3 font-semibold">
                    {c.title}
                  </th>
                ))}
                <th className="px-4 py-3 font-semibold">Overall</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => {
                const perCourse = courses.map(
                  (c) => u.progress.find((p) => p.courseSlug === c.slug)?.percent || 0
                );
                const overall = Math.round(
                  perCourse.reduce((a, b) => a + b, 0) / courses.length
                );
                return (
                  <tr key={u.id} className="border-b border-ink/5 last:border-0">
                    <td className="px-4 py-3">
                      <div className="font-medium text-ink">{u.name}</div>
                      <div className="text-xs text-slate">{u.email}</div>
                    </td>
                    <td className="px-4 py-3 text-slate">{u.department || "—"}</td>
                    {perCourse.map((pct, i) => (
                      <td key={courses[i].slug} className="px-4 py-3">
                        <PercentPill percent={pct} />
                      </td>
                    ))}
                    <td className="px-4 py-3 font-mono font-semibold text-ink">{overall}%</td>
                  </tr>
                );
              })}
              {users.length === 0 && (
                <tr>
                  <td colSpan={courses.length + 3} className="px-4 py-8 text-center text-slate">
                    No learners have signed up yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <p className="mt-6 text-xs text-slate">
          Admin access is granted via the <code className="font-mono">ADMIN_EMAILS</code>{" "}
          environment variable — add an email there and have that person log out and back
          in to grant them this view.
        </p>
      </div>
    </div>
  );
}

function StatCard({ label, value, accent }) {
  const accentClass =
    accent === "amber" ? "text-amber-dark" : accent === "teal" ? "text-teal-dark" : "text-ink";
  return (
    <div className="rounded-sig border border-ink/10 bg-white p-5">
      <p className={`font-mono text-2xl font-semibold ${accentClass}`}>{value}</p>
      <p className="mt-1 text-sm text-slate">{label}</p>
    </div>
  );
}

function PercentPill({ percent }) {
  const color =
    percent >= 100
      ? "bg-teal-light text-teal-dark"
      : percent > 0
      ? "bg-amber-light text-amber-dark"
      : "bg-ink/5 text-slate";
  return (
    <span className={`inline-block rounded-full px-2.5 py-1 font-mono text-xs font-semibold ${color}`}>
      {percent}%
    </span>
  );
}
