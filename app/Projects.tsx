"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight, Code2, Check } from "lucide-react";
import Preview from "./Preview";
import { work, type Project } from "./work";
const filters = ["All", "AI & ML", "Full stack", "Systems", "Live demos"];
export function Actions({ x, detail = false }: { x: Project; detail?: boolean }) {
  return (
    <div className="actions">
      {x.live && (
        <a className="btn live" href={x.live}>
          {x.repo==="java-hireai-portal"?"Portal preview":"Live demo"} <ArrowUpRight size={16} />
        </a>
      )}
      {!detail && (
        <Link className="case" href={x.href}>
          Case study <ArrowRight size={16} />
        </Link>
      )}
      {x.source && <a className="source" href={x.source}>
        <Code2 size={17} /> Source code
      </a>}
    </div>
  );
}
export default function Projects() {
  const [selected, set] = useState(0);
  const items = work.filter(
    (x) =>
      [
        true,
        x.ai.length > 0,
        [0, 1, 2, 4, 7, 8, 9, 10].includes(x.index),
        [5, 6, 8].includes(x.index),
        !!x.live,
      ][selected],
  );
  function card(x: Project) {
    return (
      <article key={x.repo} className={x.rank < 3 ? "feature" : "compact"}>
        <Link
          href={x.href}
          className="visual"
        >
          <span className="preview-label">Explore {x.title}. </span>
          <Preview x={x} />
        </Link>
        <div className="description">
          <div className="meta">
            <span>{String(x.rank + 1).padStart(2,"0")}</span> / {x.category}
          </div>
          <h3>
            <Link href={x.href}>{x.title}</Link>
          </h3>
          <p>{x.summary}</p>
          <p className="role">{x.role}</p>
          <div className="fact">
            <Check size={17} />
            {x.highlight}
          </div>
          <div className="stack">{x.stack.join(" Â· ")}</div>
          <details className="quick">
            <summary>Engineering notes</summary>
            <p>{x.decision}</p>
          </details>
          <Actions x={x} />
        </div>
      </article>
    );
  }
  const main = items.filter((x) => x.rank < 3),
    rest = items.filter((x) => x.rank >= 3);
  return (
    <section id="projects" className="wrap section">
      <div className="project-head">
        <h2>
          Selected projects<span>.</span>
        </h2>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((f, i) => (
            <button
              key={f}
              aria-pressed={i === selected}
              onClick={() => set(i)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="sub">
        <span>{main.length ? "Featured work" : "Other projects"}</span>
        <small role="status">
          {items.length} of {work.length} projects
        </small>
      </div>
      <div key={selected} className="filter-content">
        {main.map(card)}
        {rest.length > 0 && (
          <>
            {main.length > 0 && <h3 className="other">Other projects</h3>}
            <div className="others">{rest.map(card)}</div>
          </>
        )}
        {!items.length && (
          <button onClick={() => set(0)}>No matching projects. Show all</button>
        )}
      </div>
      {selected===0 && <details className="trends archive">
        <summary>Earlier work · 4 projects</summary>
        <div className="journal">
          {[
            ["Dbms_project","Civic grievance tracker","React, Express and Oracle XE · Track assignments and feedback across six linked tables."],
            ["insurance_cost_predictor","Insurance cost explorer","Streamlit, scikit-learn and XGBoost · Explore cost estimates and model inputs."],
            ["e-magazine29","E-magazine","Next.js, Express and MongoDB · Publish articles and manage likes and bookmarks."],
            ["med-decision-ai","Clinical query interface","React and TypeScript · UI prototype with preset responses and no clinical inference."]
          ].map(([repo,title,description])=><a key={repo} href={"https://github.com/vishalydv3406-rgb/"+repo}><strong>{title} ↗</strong><span>{description}</span></a>)}
        </div>
      </details>}
    </section>
  );
}
