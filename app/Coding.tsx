"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { Trends } from "./History";
import snapshot from "../data/stats.json";

import profile from "../data/profile.json";
import "./coding.css";

const gh = snapshot.github;
const initial = {
  leetcode: {
    ...snapshot.leetcode,
    recent: [] as { title: string; slug: string; date: string }[],
  },
  github: {
    repos: gh.repos,
    breakdown: gh.repositories.reduce<Record<string, number>>((out, r) => {
      if (r.language) out[r.language] = (out[r.language] ?? 0) + 1;
      return out;
    }, {}),
    recent: [...gh.repositories]
      .sort((a, b) => (b.pushed ?? "").localeCompare(a.pushed ?? ""))
      .slice(0, 3),
    updated: gh.updated,
    stars: gh.repositories.reduce((a, r) => a + r.stars, 0),
    languages: new Set(gh.repositories.map((r) => r.language).filter(Boolean))
      .size,
  },
};
function updated(iso: string) {
  // Fixed UTC+05:30 keeps server and browser text identical.
  return (
    new Date(Date.parse(iso) + 19800000)
      .toISOString()
      .slice(0, 16)
      .replace("T", " ") + " IST"
  );
}
export default function Coding() {
  const [stats, setStats] = useState(initial);
  useEffect(() => {
    const controller = new AbortController();
    async function read() {
      try {
        const response = await fetch("/api/stats", {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) return;
        const data = await response.json();
        if (
          data.leetcode?.username === initial.leetcode.username &&
          data.github?.updated
        )
          setStats(data);
      } catch {
        /* Keep the build snapshot while offline. */
      }
    }
    void read();
    const timer = setInterval(read, 3600000);
    return () => {
      clearInterval(timer);
      controller.abort();
    };
  }, []);
  return (
    <Dashboard
      key={stats.leetcode.updated}
      lc={stats.leetcode}
      github={stats.github}
    />
  );
}
function Dashboard({
  lc,
  github,
}: {
  lc: typeof initial.leetcode;
  github: typeof initial.github;
}) {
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

  const [view, setView] = useState(0);
  const [index, setIndex] = useState(181);
  const day = days[index];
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
              <div className="months">
                {days
                  .filter((_, i) => i % 7 === 0)
                  .map((d, i) => {
                    const date = new Date(d.date);
                    return (
                      <span key={d.date}>
                        {date.getUTCDate() <= 7 && i < 24
                          ? date.toLocaleString("en", {
                              month: "short",
                              timeZone: "UTC",
                            })
                          : ""}
                      </span>
                    );
                  })}
              </div>
              <div
                className="cp-grid"
                role="img"
                aria-label="Daily submissions for the last 26 weeks. Select a date below to inspect it."
              >
                {days.map((d) => (
                  <span
                    key={d.date}
                    title={d.date + " · " + d.count}
                    onMouseEnter={() => setIndex(days.indexOf(d))}
                    onClick={() => setIndex(days.indexOf(d))}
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
                  value={index}
                  aria-valuetext={day.date + ", " + day.count + " submissions"}
                  onChange={(e) => setIndex(Number(e.target.value))}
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
              <p>
                {lc.contests.length} contests · Problems solved in the latest{" "}
                {Math.min(lc.contests.length, 12)}
              </p>
              <div className="performance">
                {lc.contests.slice(-12).map((c) => (
                  <div
                    key={c.contest.title}
                    title={c.contest.title}
                    aria-label={
                      c.contest.title + " " + c.problemsSolved + " solved"
                    }
                    role="img"
                  >
                    <span
                      style={{
                        height:
                          (c.problemsSolved / Math.max(1, c.totalProblems)) *
                            72 +
                          "px",
                      }}
                    />
                    {c.problemsSolved}
                  </div>
                ))}
              </div>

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
        <time dateTime={lc.updated}>{updated(lc.updated)}</time>
      </small>
      <Trends calendar={calendar} end={end} />
      {lc.recent?.length > 0 && (
        <details className="trends">
          <summary>Recent accepted submissions</summary>
          {lc.recent.map((a, i) => (
            <a
              className="labrow"
              key={i}
              href={"https://leetcode.com/problems/" + a.slug + "/"}
            >
              <span>{a.title} ↗</span>
              <small>{a.date}</small>
            </a>
          ))}
        </details>
      )}
      <div className="cp-card gh-stats">
        <a href={profile.github}>
          GitHub <ArrowUpRight size={16} aria-hidden />
        </a>
        <div>
          <strong>{github.repos}</strong> public repositories
        </div>
        {github.stars > 0 && (
          <div>
            <strong>{github.stars}</strong> stars
          </div>
        )}
        <div>
          <strong>{github.languages}</strong> primary languages
        </div>
      </div>
      <small>
        <span className="events">
          {Object.entries(github.breakdown ?? {}).map(([lang, n]) => (
            <span key={lang}>
              {lang} · {n}
            </span>
          ))}
        </span>
        {github.recent?.length > 0 && (
          <span className="recent">
            Recent pushes{" "}
            {github.recent.map((r) => (
              <a key={r.name} href={profile.github + "/" + r.name}>
                {r.name} ↗
              </a>
            ))}
          </span>
        )}{" "}
        GitHub data updated{" "}
        <time dateTime={github.updated}>{updated(github.updated)}</time>
      </small>
    </section>
  );
}
