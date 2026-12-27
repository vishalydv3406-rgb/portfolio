"use client";
import { useState } from "react";
const samples: Record<string, [string, string]> = {
  "text-to-learn": [
    "server/retrieval.js",
    "lexical.forEach((d, i) => add(d, 1 / (5 + i)));\nsemantic.forEach(({ d, sim }, i) => add(d, sim / (4 + i)));\nconst result = [...ranked.values()].sort((a, b) => b.score - a.score);",
  ],
  "movie-rec": [
    "planner.py",
    "for minutes in sorted(by_time):\n    for row in nlargest(slots, by_time[minutes]):\n        # At most slots-1 of the cheaper, better films can already be in a solution.\n        if len(best) == slots and row[0] <= best[-1]:\n            break\n        shortlist.append(row)\n        best = nlargest(slots, best + [row[0]])",
  ],
};
export default function Snippet({ slug }: { slug: string }) {
  const [label, set] = useState("Copy code");
  if (!samples[slug]) return null;
  const [file, code] = samples[slug];
  return (
    <details className="sample">
      <summary>Source excerpt · {file}</summary>
      <pre tabIndex={0}>
        <code>
          {code
            .split(/(\b(?:for|in|const|if|break|new|return)\b|#.*)/g)
            .map((part, i) => (i % 2 ? <b key={i}>{part}</b> : part))}
        </code>
      </pre>
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(code);
            set("Copied");
          } catch {
            set("Select the code to copy");
          }
        }}
        aria-live="polite"
      >
        {label}
      </button>
    </details>
  );
}
