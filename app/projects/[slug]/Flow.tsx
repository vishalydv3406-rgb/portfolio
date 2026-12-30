"use client";
import { useState, useEffect } from "react";
import profile from "../../../data/profile.json";
const cases: Record<string, string[]> = {
  ...Object.fromEntries(profile.projects.filter(p=>p.trace).map(p=>[p.repo,p.trace!])),
  "text-to-learn": [
    "How does BFS start?",
    "Rank passages",
    "Review citations",
    "Embedding service unavailable",
    "Use keyword retrieval",
    "Review available excerpts",
  ],
  "movie-rec": [
    "Two movies, 190 min",
    "Score candidates",
    "Return a feasible pair",
    "Two movies, 30 min",
    "No pair fits",
    "Relax the time constraint",
  ],
  "java-hireai-portal": [
    "Candidate applies",
    "Check job and résumé",
    "Save one application",
    "Repeated application",
    "Same candidate and job",
    "Index rejects duplicate",
  ],
  "scholarmind-research-assistant": [
    "Select two papers",
    "Rank passages",
    "Quote each source",
    "Question outside the collection",
    "No supporting excerpt",
    "Flag missing evidence",
  ],
  "vishal-stock-market-analyzer": [
    "Dated observations",
    "Fit on prior dates",
    "Evaluate held-out period",
    "Future data enters training",
    "Leakage invalidates comparison",
    "Rebuild chronological split",
  ],
  "vishal-packet-inspector": [
    "Saved record",
    "Read header",
    "Count decoded packet",
    "Truncated record",
    "Header incomplete",
    "Count parse error",
  ],
  cipherlane: [
    "Join room",
    "Send message",
    "Acknowledge delivery",
    "Receiver leaves",
    "Delivery uncertain",
    "No confirmed receipt",
  ],
  "inkflow-whiteboard": [
    "Open board",
    "Load stored shapes",
    "Share drawing changes",
    "Invalid link",
    "No board selected",
    "Check routing before updates",
  ],
};
export default function Flow({
  steps,
  slug,
}: {
  steps: string[][];
  slug: string;
}) {
  const [i, set] = useState(0),
    [bad, change] = useState(false),
    [run, play] = useState(false);
  useEffect(() => {
    if (!run) return;
    const timer = setTimeout(() => {
      if (i === steps.length - 1) play(false);
      else set(i + 1);
    }, 1600);
    return () => clearTimeout(timer);
  }, [i, run, steps.length]);
  return (
    <div className="flow">
      <div className="tags">
        <button
          onClick={() => {
            if (!run) set(0);
            play(!run);
          }}
        >
          {run ? "Pause" : "Play trace"}
        </button>
        <button
          aria-pressed={bad}
          onClick={() => {
            set(0);
            change(!bad);
            play(false);
          }}
        >
          Failure scenario
        </button>
      </div>
      <div className="tags">
        {steps.map(([n], j) => (
          <button
            key={n}
            aria-pressed={i === j}
            onClick={() => {
              set(j);
              play(false);
            }}
          >
            {j + 1} · {n}
          </button>
        ))}
      </div>
      <p>{steps[i][1]}</p>
      <blockquote aria-live="polite">
        <small>
          Illustrative {bad ? "failure" : "request"} · {i + 1}/{steps.length}
        </small>
        {cases[slug][(bad ? 3 : 0) + i]}
      </blockquote>
    </div>
  );
}
