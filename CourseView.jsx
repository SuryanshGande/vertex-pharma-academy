"use client";

import { useEffect, useState } from "react";
import ContentRenderer from "./ContentRenderer";
import Quiz from "./Quiz";
import HexProgress from "./HexProgress";

export default function CourseView({ course }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [completed, setCompleted] = useState(new Set());
  const [quizScores, setQuizScores] = useState({});
  const [loading, setLoading] = useState(true);

  const activeModule = course.modules[activeIdx];
  const percent = Math.round((completed.size / course.modules.length) * 100);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/progress?course=${course.slug}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled || !data.progress) return;
        setCompleted(new Set(JSON.parse(data.progress.completedModules)));
        setQuizScores(JSON.parse(data.progress.quizScores));
      })
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [course.slug]);

  async function markRead(moduleId) {
    if (completed.has(moduleId)) return;
    const next = new Set(completed);
    next.add(moduleId);
    setCompleted(next);
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ courseSlug: course.slug, moduleId }),
    });
  }

  function handleScored(moduleId, result) {
    setQuizScores((prev) => ({ ...prev, [moduleId]: result }));
  }

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-6 py-10 lg:grid-cols-[280px_1fr]">
      {/* Sidebar */}
      <aside className="flex flex-col gap-4 lg:sticky lg:top-24 lg:self-start">
        <div className="flex items-center gap-4 rounded-sig border border-ink/10 bg-white p-4">
          <HexProgress percent={loading ? 0 : percent} size={72} />
          <div>
            <p className="font-display text-sm font-semibold text-ink">Your progress</p>
            <p className="text-xs text-slate">
              {completed.size}/{course.modules.length} modules complete
            </p>
          </div>
        </div>

        <nav className="flex flex-col gap-1 rounded-sig border border-ink/10 bg-white p-2">
          {course.modules.map((m, i) => {
            const done = completed.has(m.id);
            const score = quizScores[m.id];
            return (
              <button
                key={m.id}
                onClick={() => setActiveIdx(i)}
                className={[
                  "flex items-start gap-3 rounded-sig px-3 py-2.5 text-left text-sm transition",
                  i === activeIdx ? "bg-teal-light text-teal-dark" : "hover:bg-ink/[0.04] text-ink",
                ].join(" ")}
              >
                <span
                  className={[
                    "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full font-mono text-[10px]",
                    done ? "bg-teal text-white" : "border border-slate-light text-slate",
                  ].join(" ")}
                >
                  {done ? "✓" : i + 1}
                </span>
                <span className="flex flex-col">
                  <span className="font-medium leading-snug">{m.title}</span>
                  {score && (
                    <span className="text-xs text-slate">
                      Quiz: {score.score}/{score.total} {score.passed ? "· Passed" : ""}
                    </span>
                  )}
                </span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Content */}
      <main className="flex flex-col gap-6">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-wide text-teal-dark">
            Module {activeIdx + 1} of {course.modules.length}
          </span>
          <h2 className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
            {activeModule.title}
          </h2>
        </div>

        <ContentRenderer content={activeModule.content} />

        {activeModule.onTheJob && (
          <div className="rounded-sig border border-amber/40 bg-amber-light px-5 py-4">
            <p className="font-mono text-xs font-semibold uppercase tracking-wide text-amber-dark">
              At your workstation
            </p>
            <p className="mt-1 text-sm text-ink/90">{activeModule.onTheJob}</p>
          </div>
        )}

        {!completed.has(activeModule.id) && (
          <button
            onClick={() => markRead(activeModule.id)}
            className="w-fit rounded-sig bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-ink/85"
          >
            Mark module as read
          </button>
        )}

        {activeModule.quiz?.length > 0 && (
          <Quiz
            key={activeModule.id}
            courseSlug={course.slug}
            moduleId={activeModule.id}
            questions={activeModule.quiz}
            onScored={(result) => handleScored(activeModule.id, result)}
          />
        )}

        <div className="mt-2 flex justify-between border-t border-ink/10 pt-6">
          <button
            disabled={activeIdx === 0}
            onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
            className="rounded-sig border border-ink/15 px-4 py-2 text-sm font-medium text-ink disabled:opacity-30"
          >
            ← Previous
          </button>
          <button
            disabled={activeIdx === course.modules.length - 1}
            onClick={() => setActiveIdx((i) => Math.min(course.modules.length - 1, i + 1))}
            className="rounded-sig bg-teal px-4 py-2 text-sm font-medium text-white disabled:opacity-30"
          >
            Next module →
          </button>
        </div>
      </main>
    </div>
  );
}
