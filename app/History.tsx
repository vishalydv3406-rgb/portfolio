"use client";
import { useState } from "react";
export function Trends({
  calendar,
  end,
}: {
  calendar: Record<string, number>;
  end: number;
}) {
  const [span, set] = useState(90);
  const series = Array.from({ length: span }, (_, i) => {
    const t = end - (span - 1 - i) * 86400;
    return {
      n: calendar[t] ?? 0,
      key: new Date(t * 1000).toISOString().slice(0, 7),
    };
  });
  const months: Record<string, number> = {};
  for (const d of series) months[d.key] = (months[d.key] ?? 0) + d.n;
  return (
    <details className="trends">
      <summary>Submission trends</summary>
      <div className="tags">
        {[30, 90, 182, 365].map((d) => (
          <button key={d} aria-pressed={span === d} onClick={() => set(d)}>
            {d} days
          </button>
        ))}
      </div>
      <p>
        {series.reduce((sum, d) => sum + d.n, 0)} submissions ·{" "}
        {series.filter((d) => d.n).length} active days
      </p>
      {Object.entries(months).map(([k, n]) => (
        <div className="labrow" key={k}>
          <span>{k}</span>
          <meter
            aria-label={k}
            value={n}
            max={Math.max(1, ...Object.values(months))}
          />
          <b>{n}</b>
        </div>
      ))}
      <small>
        Partial months included. Counts reflect recorded submissions, including
        retries.
      </small>
    </details>
  );
}
export function Timeline() {
  const [i, pick] = useState(2);
  return (
    <div className="surface timeline">
      <h3>Engineering journey</h3>
      <div className="tags">
        {["2024", "2025", "2026", "2027 · planned", "2028 · expected"].map(
          (s, j) => (
            <button key={s} onClick={() => pick(j)} aria-pressed={i === j}>
              {s}
            </button>
          ),
        )}
      </div>
      <p aria-live="polite">
        {
          [
            "Started my B.Tech in Computer Science and Engineering at VIT Chennai.",
            "Practiced data structures and algorithms in C++ alongside operating systems and computer architecture.",
            "Built projects in search, recommendation systems and backend engineering.",
            "I plan to deepen my system design skills and apply them to full-stack projects.",
            "Expected B.Tech graduation in July.",
          ][i]
        }
      </p>
    </div>
  );
}
