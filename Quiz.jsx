"use client";

import { useState } from "react";

export default function Quiz({ courseSlug, moduleId, questions, onScored }) {
  const [answers, setAnswers] = useState(Array(questions.length).fill(null));
  const [submitted, setSubmitted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [result, setResult] = useState(null);

  const allAnswered = answers.every((a) => a !== null);

  function choose(qIndex, optIndex) {
    if (submitted) return;
    const next = [...answers];
    next[qIndex] = optIndex;
    setAnswers(next);
  }

  async function submit() {
    if (!allAnswered) return;
    const score = answers.reduce(
      (n, a, i) => n + (a === questions[i].answer ? 1 : 0),
      0
    );
    const total = questions.length;
    const passed = score / total >= 0.7;
    setResult({ score, total, passed });
    setSubmitted(true);
    setSaving(true);
    try {
      await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseSlug,
          moduleId,
          quizResult: { score, total, passed },
        }),
      });
      onScored?.({ score, total, passed });
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  }

  function retry() {
    setAnswers(Array(questions.length).fill(null));
    setSubmitted(false);
    setResult(null);
  }

  return (
    <div className="rounded-sig border border-ink/10 bg-white p-6">
      <h4 className="font-display text-lg font-semibold text-ink">Knowledge check</h4>
      <p className="mt-1 text-sm text-slate">
        Score 70% or higher to mark this module's quiz as passed.
      </p>

      <div className="mt-5 flex flex-col gap-6">
        {questions.map((q, qi) => (
          <fieldset key={qi} className="flex flex-col gap-2">
            <legend className="font-mono text-xs font-semibold uppercase tracking-wide text-teal-dark">
              Question {qi + 1} of {questions.length}
            </legend>
            <p className="text-sm font-medium text-ink">{q.q}</p>
            <div className="mt-1 flex flex-col gap-2">
              {q.options.map((opt, oi) => {
                const isChosen = answers[qi] === oi;
                const isCorrect = submitted && oi === q.answer;
                const isWrongChosen = submitted && isChosen && oi !== q.answer;
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={submitted}
                    onClick={() => choose(qi, oi)}
                    className={[
                      "flex items-center gap-3 rounded-sig border px-4 py-2.5 text-left text-sm transition",
                      isChosen && !submitted ? "border-teal bg-teal-light" : "border-ink/10",
                      isCorrect ? "border-teal bg-teal-light" : "",
                      isWrongChosen ? "border-amber-dark bg-amber-light" : "",
                      !submitted ? "hover:border-teal/50" : "cursor-default",
                    ].join(" ")}
                  >
                    <span
                      className={[
                        "flex h-4 w-4 shrink-0 items-center justify-center rounded-full border text-[10px]",
                        isChosen ? "border-teal-dark bg-teal-dark text-white" : "border-slate-light",
                      ].join(" ")}
                    >
                      {isChosen ? "✓" : ""}
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>

      <div className="mt-6 flex items-center gap-4">
        {!submitted ? (
          <button
            onClick={submit}
            disabled={!allAnswered}
            className="rounded-sig bg-teal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-dark disabled:cursor-not-allowed disabled:opacity-40"
          >
            Submit answers
          </button>
        ) : (
          <>
            <span
              className={[
                "rounded-full px-4 py-1.5 text-sm font-semibold",
                result.passed ? "bg-teal-light text-teal-dark" : "bg-amber-light text-amber-dark",
              ].join(" ")}
            >
              {result.score}/{result.total} — {result.passed ? "Passed" : "Not yet passed"}
            </span>
            {!result.passed && (
              <button
                onClick={retry}
                className="rounded-sig border border-ink/15 px-4 py-2 text-sm font-medium text-ink hover:border-ink/30"
              >
                Try again
              </button>
            )}
            {saving && <span className="text-xs text-slate">Saving progress…</span>}
          </>
        )}
      </div>
    </div>
  );
}
