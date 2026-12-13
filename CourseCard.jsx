import Link from "next/link";
import HexProgress from "./HexProgress";

const categoryAccent = {
  "AI & Machine Learning": "text-teal-dark bg-teal-light",
  Programming: "text-teal-dark bg-teal-light",
  "Data & Statistics": "text-teal-dark bg-teal-light",
  "Compliance & Quality": "text-ink bg-ink/[0.06]",
  Safety: "text-amber-dark bg-amber-light",
};

export default function CourseCard({ course, percent = 0 }) {
  const accent = categoryAccent[course.category] || "text-ink bg-ink/[0.06]";

  return (
    <Link
      href={`/courses/${course.slug}`}
      className="group flex flex-col justify-between gap-5 rounded-sig border border-ink/10 bg-white p-6 transition hover:border-teal/50 hover:shadow-[0_4px_24px_-8px_rgba(14,34,48,0.15)] sm:flex-row sm:items-center"
    >
      <div className="flex-1">
        <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${accent}`}>
          {course.category}
        </span>
        <h3 className="mt-3 font-display text-xl font-semibold text-ink group-hover:text-teal-dark">
          {course.title}
        </h3>
        <p className="mt-1 text-sm text-slate">{course.tagline}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-light">
          <span>{course.level}</span>
          <span>·</span>
          <span>{course.minutes} min</span>
          <span>·</span>
          <span>{course.modules.length} modules</span>
        </div>
      </div>
      <HexProgress percent={percent} sublabel={percent >= 100 ? "Completed" : percent > 0 ? "In progress" : "Not started"} />
    </Link>
  );
}
