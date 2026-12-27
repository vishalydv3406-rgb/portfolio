"use client";
import { useEffect, useState } from "react";
import { work } from "./work";
type Health = {
  checked: string;
  links: { repo: string; demo: string | null; source: string }[];
  days: Record<string, number>;
};
export function Status() {
  const [data, set] = useState<Health>();
  useEffect(() => {
    const control = new AbortController();
    fetch("/api/availability", { signal: control.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d?.links)) set(d);
      })
      .catch(() => {});
    return () => control.abort();
  }, []);
  return data ? (
    <details className="trends">
      <summary>Link checks · {data.checked.slice(0, 10)} UTC</summary>
      <p>
        Public URL checks only. A response does not test sign-in or backend
        features.
      </p>
      {data.links.map((l) => (
        <div className="labrow" key={l.repo}>
          <b>{work.find((x) => x.repo === l.repo)?.title}</b>
          <span>
            Source {l.source}
            {l.demo && " · Demo " + l.demo}
          </span>
        </div>
      ))}
      {Object.keys(data.days).length > 0 && (
        <>
          <h3>GitHub activity</h3>
          <p>Recent public events by day, limited to the latest API page.</p>
          <div className="events">
            {Object.entries(data.days)
              .sort()
              .map(([k, v]) => (
                <span key={k} title={k + " UTC"}>
                  {k.slice(5)} · {v}
                </span>
              ))}
          </div>
        </>
      )}
    </details>
  ) : null;
}
