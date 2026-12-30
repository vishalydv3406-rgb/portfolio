"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Braces,
  PanelsTopLeft,
  Server,
  Database,
  BrainCircuit,
  ChartNoAxesCombined,
  Wrench,
  Network,
} from "lucide-react";
import { groups, skills, uses, work, type Project } from "./work";
const brands: Record<string, string> = {
  "Python": "python",
  "Java": "openjdk",
  "C++": "cplusplus",
  "JavaScript": "javascript",
  "TypeScript": "typescript",
  "React": "react",
  "Redux": "redux",
  "Spring Boot": "springboot",
  "Express": "express",
  "FastAPI": "fastapi",
  "Auth0": "auth0",
  "PostgreSQL": "postgresql",
  "MongoDB": "mongodb",
  "SQLite": "sqlite",
  "Gemini": "googlegemini",
  "PyTorch": "pytorch",
  "scikit-learn": "scikitlearn",
  "pandas": "pandas",
  "NumPy": "numpy",
  "Docker": "docker",
  "JUnit": "junit5",
  "CMake": "cmake",
  "Streamlit": "streamlit"
};
const icons = [
  Braces,
  PanelsTopLeft,
  Server,
  Database,
  BrainCircuit,
  ChartNoAxesCombined,
  Wrench,
  Network,
];
function example(x: Project, s: string) {
  if (x.study) return x.bullets.find(b=>b.toLowerCase().includes(s.toLowerCase())) ?? x.implementation;
  const specific: Record<string, string> = {
    JavaScript: x.index === 0 ? "Matched tutor quotes against the passages retrieved from each lesson." : "Rendered incoming messages as text and sent separate delivery receipts.",
    "Node.js": x.index === 0 ? "Ran course search and citation checks in the tutor service." : "Ran the chat and lab tests locally with Node.",
    Express: "Connected the study interface to the course and tutor endpoints.",
    TypeScript: "Built the recruiter’s job and application screens with typed React components.",
    "Socket.IO": "The original board sends room updates over Socket.IO. My work covered the interface and routing.",
    FastAPI: x.index === 1 ? "Served film search and personalized recommendations." : "Exposed document retrieval and paper comparison through the research API.",
    "Database transactions": work[5].decision,
    "Model evaluation": x.testing,
    PyTorch: "Trained sequence models on rolling windows of historical prices.",
    LSTM: "Used a recurrent model to forecast prices from earlier trading sessions.",
    "scikit-learn": "Calculated evaluation metrics on held-out predictions.",
    XGBoost: "Compared boosted trees with neural forecasts and the last observed price.",
    pandas: "Aligned historical observations in time order before making forecast windows.",
    NumPy: "Resampled blocks of forecast errors to calculate paired confidence intervals.",
    CMake: "Defined the default executable from the reader, parser and command-line entry point.",
    BM25: x.index === 0 ? "Scored lesson passages by question terms before selecting tutor evidence." : "Ranked paper passages by query terms before combining the search results.",
    Auth0: "Handled sign-in for the course studio.",
    MongoDB:
      x.index === 7
        ? "The original board service loads saved drawings from MongoDB. My changes cover client routes."
        : "Stored course material for the tutor and lesson workflow.",
    React:
      x.index === 7
        ? x.role
        : "Built the " +
          (x.index === 0
            ? "course and study interface."
            : "candidate and recruiter screens."),
    Docker: "Defined a container setup for running the recruitment portal.",
    Streamlit: "Presented model comparisons in the local dashboard.",
    SQLite: "Kept references to papers and pages alongside their passages.",
    "Graph traversal":
      "Followed shared terms between passages to expand the tutor’s retrieval paths.",
    "Bayesian knowledge tracing": work[2].bullets[2],
    Redux: x.index === 7 ? x.testing : "",
    JUnit: work[5].bullets[2],
    "Dynamic programming": work[3].bullets[2],
    PostgreSQL:
      x.index === 1
        ? "Persisted account sessions and synced viewing progress."
        : work[5].bullets[1],
  };
  return (
    specific[s] ||
    x.bullets.find((b) => b.toLowerCase().includes(s.toLowerCase())) ||
    [
      x.decision,
      x.decision,
      x.implementation,
      x.implementation,
      x.decision,
      x.role,
      x.implementation,
      x.role,
    ][x.index]
  );
}
export default function Skills() {
  const [skill, set] = useState("Python"),
    [expanded, expand] = useState(false);
  useEffect(() => {
    function select() {
      if (!location.hash.startsWith("#skill-")) return;
      const s = skills.find(
        (k) => "#skill-" + encodeURIComponent(k) === location.hash,
      );
      if (!s) return;
      set(s);
      expand(true);
      document.getElementById("skills")?.scrollIntoView();
      document.getElementById("skill-title")?.focus({ preventScroll: true });
    }
    select();
    window.addEventListener("hashchange", select);
    window.addEventListener("selectskill", select);
    return () => {
      window.removeEventListener("hashchange", select);
      window.removeEventListener("selectskill", select);
    };
  }, []);
  return (
    <section id="skills" className="section wrap reveal">
      <h2 id="skill-title" tabIndex={-1}>
        Technical skills<span>.</span>
      </h2>
      <div className="skill-layout">
        <div>
          {Object.entries(groups).map(([title, items], i) => {
            const Icon = icons[i];
            return (
              <div className="skill-row" key={title}>
                <b>
                  <Icon size={18} />
                  {title}
                </b>
                <div>
                  {items
                    .filter((s, j) => j < 4 || expanded || s === skill)
                    .map((s) => (
                      <button
                        key={s}
                        aria-pressed={s === skill}
                        onClick={() => {
                          set(s);
                          history.replaceState(null, "", "#skill-" + encodeURIComponent(s));
                          if (matchMedia("(max-width: 760px)").matches)
                            document.getElementById("skill-evidence")?.focus();
                        }}
                      >
                        {brands[s] && (
                          <svg width="16" height="16" fill="currentColor" aria-hidden="true">
                            <use href={"/skills.svg#" + brands[s]} />
                          </svg>
                        )}
                        {s}
                      </button>
                    ))}
                </div>
              </div>
            );
          })}
          <button
            className="more"
            aria-expanded={expanded}
            onClick={() => expand(!expanded)}
          >
            {expanded ? "Show fewer skills" : "Show advanced skills"}
          </button>
        </div>
        <div id="skill-evidence" tabIndex={-1} className="evidence" aria-live="polite">
          <small>Project evidence</small>
          <h3>{skill}</h3>
          {work
            .filter((x) => uses(x, skill))
            .map((x) => (
              <Link className="result" href={x.href} key={x.repo}>
                <b>
                  {x.title}
                  <ArrowUpRight size={16} />
                </b>
                <p>{example(x, skill)}</p>
              </Link>
            ))}
        </div>
      </div>
    </section>
  );
}
