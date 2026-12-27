"use client";
import { useState, useRef } from "react";
import { work } from "./work";
import { notes } from "./notes";
import { highlights } from "./Preview";
import { X, Sparkles } from "lucide-react";
const entries = [
  {
    title: "Internships and contact",
    keys: "internship contact email availability available open looking graduate college university education",
    body: "Vishal studies Computer Science at VIT Chennai, expects to graduate in July 2028 and is open to backend and applied AI internships.",
    url: "/recruiter",
  },
  {
    title: "Selected projects",
    keys: "strongest featured best top projects portfolio summary",
    body: "Explore Text to Learn for applied AI, Vishal Rangmanch for algorithms and HireAI for backend engineering.",
    url: "/#projects",
  },
  {
    title: "Coding practice",
    keys: "leetcode coding dsa contests solved statistics",
    body: "The coding dashboard tracks problem counts, active days and contest results with a timestamp for each source.",
    url: "/#coding",
  },
  ...work.map((x) => ({
    title: x.title,
    keys: [
      x.stack.some((s) => ["Node.js", "Spring Boot", "FastAPI"].includes(s))
        ? "backend"
        : "",
      x.ai.length ? "AI" : "",
      ...x.ai,
      ...x.stack,
      ...x.steps.flat(),
      x.problem,
      x.repo,
    ].join(" "),
    body: highlights[x.repo] + " " + x.bullets.slice(1, 2).join(" "),
    url: "/projects/" + x.repo,
  })),
  ...notes.map((n) => ({
    title: n.title,
    keys: n.topic + " " + n.rule,
    body: n.lead,
    url: "/journal/" + n.slug,
  })),
];
const suggestions = [
  "Strongest projects",
  "Backend experience",
  "AI tutor architecture",
  "Dynamic programming",
  "Internships",
];
const tokens = (q: string) =>
  new Set(
    (
      q
        .toLowerCase()
        .replace(/\bserver.side\b|\bapis?\b/g, "backend")
        .replace(/artificial intelligence/g, "ai")
        .replace(/rag\b/g, "retrieval")
        .replace(/\bdp\b/g, "dynamic programming")
        .match(/[a-z0-9+#]+/g) ?? []
    )
      .filter(
        (w) =>
          ![
            "my",
            "this",
            "for",
            "has",
            "what",
            "which",
            "his",
            "is",
            "a",
            "about",
            "do",
            "can",
            "me",
            "you",
            "vishal",
            "tell",
            "experience",
            "the",
            "in",
            "are",
            "does",
            "he",
            "how",
            "on",
            "with",
            "of",
            "and",
            "to",
            "use",
            "used",
            "did",
            "i",
            "explain",
            "architecture",
            "an",
          ].includes(w),
      )
      .map((w) => w.replace(/s$/, "")),
  );
const index = entries.map((e) => [
  tokens(e.title),
  tokens(e.keys + " " + e.body),
]);
function retrieve(q: string) {
  const words = [...tokens(q)];
  return entries
    .map((e, i) => ({
      e,
      score: words.reduce(
        (score, w) =>
          score +
          (index[i][0].has(w) ? 4 : index[i][1].has(w) ? 1 : 0) *
            Math.log(
              1 +
                entries.length /
                  Math.max(
                    1,
                    index.filter((a) => a.some((t) => t.has(w))).length,
                  ),
            ),
        0,
      ),
    }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((r) => r.e);
}
type Model = {
  availability: () => Promise<string>;
  create: () => Promise<{
    prompt: (q: string, opts: { signal: AbortSignal }) => Promise<string>;
    destroy: () => void;
  }>;
};
export default function Ask() {
  const ref = useRef<HTMLDialogElement>(null),
    id = useRef(0);
  const [q, set] = useState(""),
    [hits, show] = useState<typeof entries | null>(null),
    [mode, status] = useState("");
  async function ask(s: string) {
    const current = ++id.current;
    set(s);
    const matches = retrieve(s);
    show(matches);
    status("Local search");
    const model = (window as Window & { LanguageModel?: Model }).LanguageModel;
    if (matches.length < 2 || !model) return;
    try {
      if (
        (await model.availability()) !== "available" ||
        id.current !== current
      )
        return;
      const session = await model.create();
      try {
        const answer = await session.prompt(
          "Select the most relevant source for this question. Return only its integer index starting at 0. Question: " +
            JSON.stringify(s) +
            " Sources: " +
            JSON.stringify(matches.map((m) => [m.title, m.body])),
          { signal: AbortSignal.timeout(5000) },
        );
        const n = Number(answer.trim());
        if (
          id.current === current &&
          /^[012]$/.test(answer.trim()) &&
          matches[n]
        ) {
          show([matches[n], ...matches.filter((_, i) => i !== n)]);
          status("Ranked with on-device AI");
        }
      } finally {
        session.destroy();
      }
    } catch {
      /* Evidence remains available without a browser model. */
    }
  }
  return (
    <>
      <button className="button ask" onClick={() => ref.current?.showModal()}>
        <Sparkles size={16} />
        Ask about Vishal
      </button>
      <dialog
        aria-label="Ask about Vishal"
        ref={ref}
        className="ask-panel"
        onClose={() => id.current++}
      >
        <div className="bar">
          <strong>Ask about Vishal</strong>
          <button
            aria-label="Close assistant"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
        </div>
        <small>
          Search verified portfolio entries. Questions stay on this device.
        </small>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void ask(q);
          }}
        >
          <input
            aria-label="Portfolio question"
            maxLength={180}
            required
            value={q}
            onChange={(e) => set(e.target.value)}
            placeholder="What has Vishal built with Java?"
          />
          <button className="button primary">Ask</button>
        </form>
        <div className="tags">
          {suggestions.map((s) => (
            <button key={s} onClick={() => void ask(s)}>
              {s}
            </button>
          ))}
        </div>
        <div aria-live="polite">
          {hits && <small>{mode}</small>}
          {hits?.length === 0 && (
            <p>No matching evidence. Try a skill or project name.</p>
          )}
          {hits?.map((h) => (
            <a key={h.url} onClick={() => ref.current?.close()} href={h.url}>
              <strong>{h.title} ↗</strong>
              <p>{h.body}</p>
            </a>
          ))}
        </div>
      </dialog>
    </>
  );
}
