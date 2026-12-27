"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import snapshot from "../data/stats.json";
const lc = snapshot.leetcode;
import profile from "../data/profile.json";
import "./coding.css";

const end = Date.parse(lc.updated.slice(0, 10)) / 1000;
const calendar: Record<string, number> = lc.calendar;
const dayLabel = (unix: number) =>
  new Date(unix * 1000).toISOString().slice(0, 10);
const days = Array.from({ length: 182 }, (_, i) => {
  const t = end - (181 - i) * 86400;
  return { date: dayLabel(t), count: calendar[t] ?? 0 };
});
const tabs = ["Activity", "Topics", "Contests"];
const levels = [
  ["Easy", lc.easy],
  ["Medium", lc.medium],
  ["Hard", lc.hard],
] as const;

export default function Coding() {
  const [view, setView] = useState(0);
  const [day, setDay] = useState(days[days.length - 1]);
  return (
    <section id="coding" className="wrap">
      <div className="cp-title">
        <h2>Coding practice</h2>
        <a href={profile.leetcode}>
          LeetCode <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      <div className="cp-layout">
        <div className="cp-card">
          <p>
            <strong>{lc.solved}</strong> problems solved
          </p>
          <div className="cp-bar" aria-hidden>
            {levels.map(([label, count]) => (
              <span key={label} style={{ flex: count }} />
            ))}
          </div>
          {levels.map(([label, count]) => (
            <p key={label} className="cp-row">
              <i />
              {label}
              <b>{count}</b>
            </p>
          ))}
          <small>{lc.badges.length} badges</small>
        </div>
        <div className="cp-card">
          <div className="cp-toggle">
            {tabs.map((name, i) => (
              <button
                key={name}
                aria-pressed={view === i}
                onClick={() => setView(i)}
              >
                {name}
              </button>
            ))}
          </div>
          {view === 0 && (
            <>
              <p>
                {lc.activeDays} active days · {lc.streak}-day streak over the
                past year
              </p>
              <div
                className="cp-grid"
                role="img"
                aria-label="Daily submissions for the last 26 weeks. Select a date below to inspect it."
              >
                {days.map((d) => (
                  <span
                    key={d.date}
                    title={d.date + " · " + d.count}
                    onMouseEnter={() => setDay(d)}
                    onClick={() => setDay(d)}
                    style={{
                      background: d.count ? "var(--accent)" : "var(--line)",
                      opacity: d.count ? Math.min(1, 0.26 + d.count * 0.08) : 1,
                      outline: d.date === day.date ? "1px solid var(--fg)" : "",
                    }}
                  />
                ))}
              </div>
              <div className="cp-date">
                <input
                  type="range"
                  aria-label="Submission date"
                  min={0}
                  max={days.length - 1}
                  value={days.indexOf(day)}
                  aria-valuetext={day.date + ", " + day.count + " submissions"}
                  onChange={(e) => setDay(days[Number(e.target.value)])}
                />
                <output>
                  {day.date} · {day.count} submission
                  {day.count === 1 ? "" : "s"}
                </output>
              </div>
            </>
          )}
          {view === 1 && (
            <>
              <small>Problems can have multiple topic tags.</small>
              <div
                className="cp-scroll"
                tabIndex={0}
                role="region"
                aria-label="Problems per topic"
              >
                {lc.topics.map((t) => (
                  <div className="cp-topic" key={t.tagName}>
                    <span>{t.tagName}</span>
                    <meter
                      min={0}
                      max={lc.topics[0].problemsSolved}
                      value={t.problemsSolved}
                      aria-label={t.tagName}
                    />
                    <b>{t.problemsSolved}</b>
                  </div>
                ))}
              </div>
            </>
          )}
          {view === 2 && (
            <>
              <p>{lc.contests.length} contests</p>

              <details>
                <summary>Contest results</summary>
                {[...lc.contests].reverse().map((x) => (
                  <p className="cp-result" key={x.contest.title}>
                    {x.contest.title} · {dayLabel(x.contest.startTime)}
                    <br />
                    {x.problemsSolved}/{x.totalProblems} solved
                  </p>
                ))}
              </details>
            </>
          )}
        </div>
      </div>
      <small>
        LeetCode data updated{" "}
        <time dateTime={lc.updated}>{lc.updated.slice(0, 10)}</time>
      </small>
    </section>
  );
}
