"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import snapshot from "../data/stats.json";

import profile from "../data/profile.json";
import "./coding.css";
import { Trends } from "./History";
import { Heat, Contest } from "./Charts";

const gh = snapshot.github;
const initial = {
  leetcode: snapshot.leetcode,
  github: {
    repos: gh.repos,
    activity: gh.activity,
    repositories: gh.repositories,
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
  const [stats, setStats] = useState(initial),
    [status, report] = useState("loading");
  useEffect(() => {
    const controller = new AbortController();
    async function read() {
      try {
        const response = await fetch("/api/stats", {
          signal: controller.signal,
          cache: "no-store",
        });
        if (!response.ok) throw Error();
        const data = await response.json();
        if (
          data.leetcode?.username === initial.leetcode.username &&
          data.github?.updated &&
          Array.isArray(data.github.repositories) &&
          data.leetcode.topics?.length &&
          data.leetcode.contests &&
          data.leetcode.calendar
        ) {
          setStats(data);
          report("ready");
        } else throw Error();
      } catch {
        if (!controller.signal.aborted) report("offline");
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
      status={status}
      key={stats.leetcode.updated}
      lc={stats.leetcode}
      github={stats.github}
    />
  );
}
function Dashboard({
  status,
  lc,
  github,
}: {
  status: string;
  lc: typeof initial.leetcode & {recent?: {title:string;slug:string;date:string}[]};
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

  return (
    <section id="coding" className="wrap reveal section">
      <div className="cp-title">
        <h2>
          Coding practice<span>.</span>
        </h2>
        <a href={profile.leetcode}>
          LeetCode <ArrowUpRight size={16} aria-hidden />
        </a>
      </div>
      {status === "loading" && (
        <div
          role="status"
          aria-label="Refreshing public statistics"
          className="skeleton"
        />
      )}
      {status === "offline" && (
        <p role="status">
          Live refresh unavailable. Showing the last saved statistics.
        </p>
      )}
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
          <small>
            {lc.badges.length > 0 &&
              lc.badges.length +
                " badges · " +
                Array.from(new Set(lc.badges)).join(", ")}
          </small>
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
              <Heat days={days} />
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
          {view === 2 && <Contest lc={lc} />}
        </div>
      </div>
      <small>
        LeetCode updated{" "}
        <time dateTime={lc.updated}>{updated(lc.updated)}</time>
      </small>
      <Trends calendar={calendar} end={end} />
      {!!lc.recent?.length && <details className="trends"><summary>Recently accepted solutions</summary>
        {lc.recent.map(v=><a className="labrow" key={v.slug} href={"https://leetcode.com/problems/"+v.slug+"/"}>{v.title} <time>{v.date}</time></a>)}
      </details>}
      <div className="gh-head">
        <h3>GitHub activity</h3>
        <a href={profile.github}>
          View profile <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="cp-layout">
        <div className="cp-card gh">
          <p>
            <strong>{github.repos}</strong> public repositories
          </p>
          {github.stars > 0 && <p>{github.stars} stars</p>}
          <small>Primary languages</small>
          <p>
            {Array.from(
              new Set(
                github.repositories.map((r) => r.language).filter(Boolean),
              ),
            ).join(" · ")}
          </p>
          <small>Recent pushes</small>
          {[...github.repositories]
            .filter((r) => r.pushed)
            .sort((a, b) => b.pushed.localeCompare(a.pushed))
            .slice(0, 3)
            .map((r) => (
              <a key={r.name} href={profile.github + "/" + r.name}>
                {r.name} <time>{r.pushed.slice(0, 10)}</time>
              </a>
            ))}
        </div>
        <div className="cp-card">
          <p>GitHub contributions · Last 26 weeks</p>
          {github.activity?.length ? (
            <Heat
              github
              days={github.activity.map((v) => ({
                date: v.date,
                count: v.level,
              }))}
            />
          ) : (
            <p>
              Contribution history unavailable.{" "}
              <a href={profile.github}>See GitHub</a>
            </p>
          )}
        </div>
      </div>
      <small>
        GitHub updated{" "}
        <time dateTime={github.updated}>{updated(github.updated)}</time>
      </small>
    </section>
  );
}
