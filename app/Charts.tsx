"use client";
import { useState } from "react";
import snapshot from "../data/stats.json";
type Cell = { date: string; count: number };
export function Heat({
  days,
  github = false,
}: {
  days: Cell[];
  github?: boolean;
}) {
  const [index, set] = useState(days.length - 1),
    d = days[index] ?? days.at(-1);
  if (!d) return null;
  const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const describe = (v: Cell) =>
    v.date +
    " · " +
    (github
      ? "Level " + v.count + " of 4"
      : v.count + " submission" + (v.count === 1 ? "" : "s"));
  return (
    <div className="heat">
      <div className="months">
        {days.map((x, i) =>
          i % 7 === 0 && i < 169 && new Date(x.date).getUTCDate() < 8 ? (
            <span key={x.date} style={{ gridColumn: i / 7 + 1 + " / span 2" }}>
              {new Date(x.date).toLocaleString("en", {
                month: "short",
                timeZone: "UTC",
              })}
            </span>
          ) : null,
        )}
      </div>
      <div className="week">
        <div>
          {days.slice(0, 7).map((x, i) => (
            <span key={x.date}>
              {i % 2 ? "" : weekdays[new Date(x.date).getUTCDay()]}
            </span>
          ))}
        </div>
        <div
          className="cp-grid"
          role="img"
          aria-label={
            (github
              ? "GitHub contribution intensity"
              : "LeetCode submissions") +
            " over 26 weeks. Use the date slider for details."
          }
        >
          {days.map((v, i) => (
            <span
              key={v.date}
              title={describe(v)}
              onMouseEnter={() => set(i)}
              onClick={() => set(i)}
              style={{
                background: v.count ? "var(--accent)" : "var(--line)",
                opacity: v.count
                  ? Math.min(1, 0.25 + v.count * (github ? 0.19 : 0.085))
                  : 1,
                outline: i === index ? "2px solid var(--fg)" : "",
              }}
            />
          ))}
        </div>
      </div>
      <div className="cp-date">
        <input
          type="range"
          min={0}
          max={days.length - 1}
          value={index}
          aria-label={github ? "Contribution date" : "Submission date"}
          aria-valuetext={describe(d)}
          onChange={(e) => set(+e.target.value)}
        />
        <output>{describe(d)}</output>
      </div>
      <small className="legend">
        Less{" "}
        {[0, 1, 2, 3, 4].map((i) => (
          <i key={i} style={{ opacity: 0.18 + 0.2 * i }} />
        ))}{" "}
        More · {github ? "Relative activity" : "Submissions per day"}
      </small>
    </div>
  );
}
export function Contest({ lc }: { lc: typeof snapshot.leetcode }) {
  const list = lc.contests,
    [i, set] = useState(list.length - 1),
    v = list[i];
  if (!v || !lc.rating) return <p>No contest data available.</p>;
  const lo = Math.min(...list.map((x) => x.rating)) - 5;
  const points = list.map((x, j) => [
    12 + (j * 376) / Math.max(1, list.length - 1),
    92 - (80 * (x.rating - lo)) / (lc.peak + 5 - lo),
  ]);
  return (
    <div className="contest">
      <p>
        Rating <b>{lc.rating}</b> · Peak <b>{lc.peak}</b> · {list.length}{" "}
        contests
      </p>
      <svg
        viewBox="0 0 400 106"
        role="img"
        aria-label="Rating after each attended contest, oldest to newest"
      >
        <polyline
          points={points.map((t) => t.join(",")).join(" ")}
          stroke="var(--accent)"
          fill="none"
          strokeWidth="2"
        />
        {points.map(([x, y], j) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r={i === j ? 6 : 4}
            onMouseEnter={() => set(j)}
            onClick={() => set(j)}
            fill={i === j ? "var(--fg)" : "var(--accent)"}
          >
            <title>
              {list[j].contest.title + " · " + Math.round(list[j].rating)}
            </title>
          </circle>
        ))}
      </svg>
      <input
        aria-label="Contest history"
        type="range"
        min="0"
        max={list.length - 1}
        value={i}
        onChange={(e) => set(+e.target.value)}
        aria-valuetext={v.contest.title + " rating " + Math.round(v.rating)}
      />
      <output>
        {v.contest.title} · {Math.round(v.rating)} · {v.problemsSolved}/
        {v.totalProblems} solved
      </output>
      <details>
        <summary>Contest results</summary>
        {[...list].reverse().map((x) => (
          <p className="cp-result" key={x.contest.startTime}>
            {new Date(x.contest.startTime * 1000).toISOString().slice(0, 10)} ·{" "}
            {x.contest.title} · {x.problemsSolved}/{x.totalProblems} solved ·{" "}
            {Math.round(x.rating)}
          </p>
        ))}
      </details>
    </div>
  );
}
