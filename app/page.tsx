"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Download,
  Mail,
  ArrowRight,
  Menu,
  Search,
  X,
  MapPin,
  GraduationCap,
} from "lucide-react";
import { motion } from "motion/react";
import Preview, { highlights } from "./Preview";
import { ThemeButton } from "./Theme";
import Link from "next/link";
import p from "../data/profile.json";
import { work } from "./work";
import Coding from "./Coding";
import Ask from "./Ask";
import { Timeline } from "./History";
import { Status } from "./Status";
import { notes } from "./notes";
import { Resume } from "./Extras";
import Knot from "./Knot";
const nav = [
  "Home",
  "Projects",
  "Coding",
  "Skills",
  "Journal",
  "About",
  "Education",
  "Contact",
];
const links = { GitHub: p.github, LinkedIn: p.linkedin, LeetCode: p.leetcode };
function Social() {
  return (
    <div className="social">
      {Object.entries(links).map(([name, url]) => (
        <a key={name} href={url}>
          {name}
          <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}
const ordered = [work[0], work[1], work[3], work[2], ...work.slice(4)];
const filters = [
  "All",
  "AI & ML",
  "Full stack",
  "Systems",
  "Live demos",
] as const;
function matches(
  project: (typeof work)[number],
  filter: (typeof filters)[number],
) {
  switch (filter) {
    case "AI & ML":
      return project.ai.length > 0;
    case "Full stack":
      return [
        "text-to-learn",
        "movie-rec",
        "java-hireai-portal",
        "scholarmind-research-assistant",
        "inkflow-whiteboard",
      ].includes(project.repo);
    case "Systems":
      return ["cipherlane", "vishal-packet-inspector"].includes(project.repo);
    case "Live demos":
      return Boolean(project.live);
    default:
      return true;
  }
}
const groups: Record<string, string[]> = {
  Languages: ["C++", "Java", "Python", "JavaScript", "TypeScript"],
  Frontend: ["React", "Redux", "Streamlit"],
  Backend: [
    "Spring Boot",
    "Node.js",
    "Express",
    "FastAPI",
    "Auth0",
    "WebSockets",
    "Socket.IO",
  ],
  Databases: ["PostgreSQL", "MongoDB", "SQLite", "SQL"],
  "Applied AI": [
    "RAG",
    "Gemini",
    "BM25",
    "Text embeddings",
    "Hybrid search",
    "Reciprocal rank fusion",
    "Bayesian knowledge tracing",
  ],
  "Machine learning": [
    "PyTorch",
    "scikit-learn",
    "pandas",
    "NumPy",
    "LSTM",
    "XGBoost",
    "Model evaluation",
    "TF-IDF",
    "Recommendation systems",
    "Collaborative filtering",
    "Time series forecasting",
  ],
  "Build & testing": ["Docker", "CMake", "JUnit"],
  "Algorithms & networks": ["Dynamic programming", "PCAP"],
};
const skills = [...new Set(work.flatMap((x) => [...x.stack, ...x.ai]))];
const email = "vishalydv3406@gmail.com";
export default function Page() {
  const [preview, showPreview] = useState("");
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = ordered.filter((x) => matches(x, filter));
  const [current, select] = useState("home"),
    [copied, copy] = useState(""),
    [q, query] = useState(""),
    [skill, choose] = useState("RAG");
  const dialog = useRef<HTMLDialogElement>(null);
  function open() {
    query("");
    dialog.current?.showModal();
    dialog.current?.scrollTo(0, 0);
    dialog.current?.querySelector("input")?.focus();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    }
    function track() {
      const active = nav.filter(
        (x) =>
          (document.getElementById(x.toLowerCase())?.getBoundingClientRect()
            .top ?? Infinity) <= 120,
      );
      select(
        window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 2
          ? "contact"
          : (active.at(-1)?.toLowerCase() ?? "home"),
      );
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", track);
    };
  }, []);
  return (
    <div className="shell" id="home">
      <a href="#projects" className="skip">
        Skip to projects
      </a>
      <header>
        <div className="wrap bar">
          <a className="logo" href="#home" aria-label="VY — Vishal Yadav home">
            V<span>Y</span>
          </a>
          <nav>
            {nav.slice(1).map((x) => (
              <a
                aria-current={
                  current === x.toLowerCase() ? "location" : undefined
                }
                key={x}
                href={"#" + x.toLowerCase()}
              >
                {x}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button
              className="key"
              onClick={open}
              aria-label="Open commands Ctrl K"
            >
              <Search size={15} />
              Ctrl K
            </button>
            <ThemeButton />
            <a className="button small" href="/resume.pdf" download>
              Resume <Download size={16} />
            </a>
            <button className="mobile" onClick={open} aria-label="Menu">
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <dialog
        aria-label="Navigation and search"
        ref={dialog}
        onKeyDown={(e) => {
          const items = Array.from(e.currentTarget.querySelectorAll("a"));
          if (!items.length) return;
          const i = items.indexOf(document.activeElement as HTMLAnchorElement);
          if (e.key === "Enter" && e.target instanceof HTMLInputElement) {
            e.preventDefault();
            items[0].click();
          }
          if (e.key === "ArrowDown" || e.key === "ArrowUp") {
            e.preventDefault();
            items[
              i < 0
                ? e.key === "ArrowUp"
                  ? items.length - 1
                  : 0
                : (i + (e.key === "ArrowUp" ? -1 : 1) + items.length) %
                  items.length
            ].focus();
          }
        }}
      >
        <div className="bar">
          <input
            aria-label="Search commands"
            placeholder="Search projects, skills and pages"
            autoFocus
            value={q}
            onChange={(e) => query(e.target.value)}
          />
          <button onClick={() => dialog.current?.close()} aria-label="Close">
            <X />
          </button>
        </div>
        {Object.entries({
          ...Object.fromEntries(nav.map((x) => [x, "#" + x.toLowerCase()])),
          ...links,
          "Recruiter mode": "/recruiter",
          ...Object.fromEntries(
            work.map((x) => [x.title, "/projects/" + x.repo]),
          ),
          ...Object.fromEntries(
            skills.map((s) => ["Skill · " + s, "#examples"]),
          ),
          "Download resume": "/resume.pdf",
          "Toggle theme": "#",
        })
          .filter(([x]) => x.toLowerCase().includes(q.toLowerCase()))
          .map(([x, url]) => (
            <a
              key={x}
              href={url}
              download={x.startsWith("Download")}
              onClick={(e) => {
                if (url === "#") {
                  e.preventDefault();
                  document.getElementById("theme-switch")?.click();
                }
                if (x.startsWith("Skill · ")) {
                  choose(x.slice(8));
                  requestAnimationFrame(() =>
                    document.getElementById("examples")?.focus(),
                  );
                }
                dialog.current?.close();
              }}
            >
              {x}
            </a>
          ))}
      </dialog>
      <main>
        <div className="sky">
          <div className="wrap hero">
            <div>
              <div className="eyebrow">
                <MapPin size={15} />
                VIT Chennai · CSE · 2028
              </div>
              <h1>
                Vishal Yadav<span>.</span>
              </h1>
              <h2>
                Backend Engineering <span>/</span> Applied AI
              </h2>
              <p>
                I build tools that trace answers to course notes, plan movie
                nights and manage job applications.
              </p>
              <a className="availability" href="#contact">
                Open to software engineering internships{" "}
                <ArrowRight size={15} />
              </a>
              <div className="actions">
                <motion.a
                  whileHover={{ y: -2 }}
                  className="button primary"
                  href="#projects"
                >
                  View projects <ArrowRight size={18} />
                </motion.a>
                <a className="button" href="/resume.pdf" download>
                  <Download size={17} />
                  Download resume
                </a>
              </div>
              <div className="actions">
                <Link className="recruit" href="/recruiter">
                  Recruiter mode ↗
                </Link>
                <Ask />
              </div>
              <Social />
            </div>
            <Knot />
          </div>
        </div>
        <section className="wrap blocky" id="projects">
          <div className="bar">
            <h2>Selected projects</h2>
            <a href={p.github}>
              GitHub <ArrowUpRight size={17} />
            </a>
          </div>
          <div
            className="tags project-filters"
            role="group"
            aria-label="Filter projects"
          >
            {filters.map((f) => (
              <button
                key={f}
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
              >
                {f}
              </button>
            ))}
            <small aria-live="polite">
              {visible.length} of {ordered.length} projects
            </small>
          </div>
          <div className="cards" key={filter}>
            {visible.map((x) => {
              const i = ordered.indexOf(x);
              return (
                <article className={i < 3 ? "feature" : "compact"} key={x.repo}>
                  <Link
                    tabIndex={-1}
                    aria-hidden="true"
                    className="visual"
                    onPointerEnter={(e) => {
                      if (
                        e.pointerType === "mouse" &&
                        matchMedia("(prefers-reduced-motion:no-preference)")
                          .matches
                      )
                        showPreview(x.repo);
                    }}
                    onPointerLeave={() => showPreview("")}
                    href={"/projects/" + x.repo}
                  >
                    <Preview project={x} />
                    {preview === x.repo && (
                      <video
                        muted
                        autoPlay
                        playsInline
                        src={"/demos/" + x.repo + ".mp4"}
                        onEnded={() => showPreview("")}
                        onError={() => showPreview("")}
                      />
                    )}
                  </Link>
                  <div className="copy">
                    {i < 3 && (
                      <div className="eyebrow">
                        0{i + 1} / {["Applied AI", "Algorithms", "Backend"][i]}
                      </div>
                    )}
                    <Link href={"/projects/" + x.repo}>
                      <h3>
                        {x.title} <ArrowUpRight />
                      </h3>
                    </Link>
                    <p>{x.summary}</p>
                    <p className="decision">{highlights[x.repo]}</p>
                    <Link
                      href={"/projects/" + x.repo + "#playground"}
                      className="play"
                    >
                      ▷ Try playground
                    </Link>
                    <details className="quick">
                      <summary>Engineering notes</summary>
                      <p>{x.result}</p>
                    </details>
                    <div className="tags">
                      {x.stack.slice(0, 3).map((s) => (
                        <span key={s}>{s}</span>
                      ))}
                    </div>
                    <div className="links">
                      <Link href={"/projects/" + x.repo}>Case study</Link>
                      <a href={p.github + "/" + x.repo}>Source</a>
                      {x.live && (
                        <a className="demo" href={x.live}>
                          Live demo ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <div className="wrap">
          <Status />
        </div>
        <Coding />
        <section className="wrap blocky" id="skills">
          <h2>Technical skills</h2>
          <div className="skill-layout">
            <div>
              {Object.entries(groups).map(([name, tags]) => (
                <div className="skill-row" key={name}>
                  <h3>{name}</h3>
                  <div className="tags">
                    {tags
                      .filter((s) => skills.includes(s))
                      .map((s) => (
                        <button
                          key={s}
                          aria-pressed={s === skill}
                          onClick={() => {
                            choose(s);
                            if (matchMedia("(max-width:900px)").matches)
                              requestAnimationFrame(() =>
                                document.getElementById("examples")?.focus(),
                              );
                          }}
                        >
                          {s}
                        </button>
                      ))}
                  </div>
                </div>
              ))}
            </div>
            <div
              tabIndex={-1}
              id="examples"
              className="evidence"
              aria-live="polite"
            >
              <strong>Projects using {skill}</strong>
              {work
                .filter((x) => x.stack.includes(skill) || x.ai.includes(skill))
                .map((x) => (
                  <Link
                    className="result"
                    key={x.repo}
                    href={"/projects/" + x.repo}
                  >
                    <span>
                      {x.title} ↗<small>{highlights[x.repo]}</small>
                    </span>
                  </Link>
                ))}
            </div>
          </div>
        </section>
        <section className="wrap blocky" id="journal">
          <h2>Engineering journal</h2>
          <div className="journal">
            {notes.map((n) => (
              <Link key={n.slug} href={"/journal/" + n.slug}>
                <small>{n.topic}</small>
                <strong>{n.title} ↗</strong>
              </Link>
            ))}
          </div>
        </section>
        <div className="wrap bio blocky">
          <section id="about">
            <h2>About me</h2>
            <p>
              I like problems where I can test whether a design works. For my
              movie planner, that meant fitting a lineup into one evening. For
              my AI tutor, it meant checking if a passage supports an answer.
            </p>
            <p>
              I’m looking for software engineering internships focused on
              backend systems and applied AI.
            </p>
          </section>
          <section id="education">
            <h2>Education</h2>
            <GraduationCap />
            <h3>{p.school}</h3>
            <p>{p.degree}</p>
            <p>July 2024 – {p.graduation} (expected)</p>
          </section>
        </div>
        <div className="wrap">
          <Timeline />
        </div>
        <section className="wrap blocky" id="contact">
          <Resume />
          <h2>Let’s work together</h2>
          <p>
            I’m looking for internships in backend engineering and applied AI.
          </p>
          <div className="actions">
            <a className="button" href={"mailto:" + email}>
              <Mail size={16} />
              {email}
            </a>
            <button
              className="button"
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(email);
                  copy("Copied");
                } catch {
                  copy("Select the address to copy");
                }
              }}
              aria-live="polite"
            >
              {copied || "Copy email"}
            </button>
            <a className="button primary" href={p.linkedin}>
              Connect on LinkedIn <ArrowUpRight size={18} />
            </a>
          </div>
          <Social />
          <details className="privacy">
            <summary>Page analytics</summary>
            <p>
              Production page views help me see which projects people read. The
              page counter records only the page path in hosting logs. It skips
              Do Not Track and Global Privacy Control requests. Questions and
              playground input stay in your browser.
            </p>
          </details>
          <footer>
            © {new Date().getFullYear()} Vishal Yadav
            <a href="#home">Back to top ↑</a>
          </footer>
        </section>
      </main>
      <div className="dock" role="navigation" aria-label="Quick links">
        <a href="#projects">Projects</a>
        <a href="#journal">Journal</a>
        <a href="/recruiter">Recruiter</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  );
}
