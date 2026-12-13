"use client";

// A hexagon ring stands in for the generic circular progress bar — a nod
// to the six-membered ring at the center of countless drug-discovery
// molecules. Percent complete is drawn as an arc-length fraction of the
// hexagon's perimeter, traced clockwise from the top vertex.

function hexPoints(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i - 90);
    pts.push([cx + r * Math.cos(angle), cy + r * Math.sin(angle)]);
  }
  return pts;
}

export default function HexProgress({ percent = 0, size = 96, label, sublabel }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.42;
  const pts = hexPoints(cx, cy, r);
  const pointsStr = pts.map((p) => p.join(",")).join(" ");

  // approximate perimeter for a regular hexagon: 6 * side length
  const side = 2 * r * Math.sin(Math.PI / 6);
  const perimeter = side * 6;
  const dash = (Math.min(Math.max(percent, 0), 100) / 100) * perimeter;

  return (
    <div className="inline-flex flex-col items-center gap-1" role="img" aria-label={`${percent}% complete`}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <polygon
            points={pointsStr}
            fill="none"
            stroke="#DCE6E4"
            strokeWidth="6"
            strokeLinejoin="round"
          />
          <polygon
            points={pointsStr}
            fill="none"
            stroke={percent >= 100 ? "#157A72" : "#E2A33D"}
            strokeWidth="6"
            strokeLinejoin="round"
            strokeDasharray={`${dash} ${perimeter}`}
            strokeLinecap="round"
            style={{ transition: "stroke-dasharray 0.6s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-mono font-mono-num text-lg font-semibold text-ink">
            {percent}%
          </span>
        </div>
      </div>
      {label && <span className="text-sm font-medium text-ink">{label}</span>}
      {sublabel && <span className="text-xs text-slate">{sublabel}</span>}
    </div>
  );
}
