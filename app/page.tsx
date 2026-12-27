"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Download,
  Sun,
  Moon,
  ArrowRight,
  Menu,
  Search,
  X,
  MapPin,
  GraduationCap,
} from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import p from "../data/profile.json";
import { work } from "./work";
import Coding from "./Coding";
import Knot from "./Knot";
const nav = [
  "Home",
  "Projects",
  "About",
  "Coding",
  "Skills",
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
export default function Page() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = ordered.filter((x) => matches(x, filter));
  const [light, toggle] = useState(false),
    [q, query] = useState(""),
    [skill, choose] = useState("RAG");
  const dialog = useRef<HTMLDialogElement>(null);
  function open() {
    query("");
    dialog.current?.showModal();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  return (
    <div className={light ? "shell light" : "shell"} id="home">
      <header>
        <div className="wrap bar">
          <a className="logo" href="#home" aria-label="VY — Vishal Yadav home">
            V<span>Y</span>
          </a>
          <nav>
            {nav.slice(1).map((x) => (
              <a key={x} href={"#" + x.toLowerCase()}>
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
            <button onClick={() => toggle(!light)} aria-label="Toggle theme">
              {light ? <Moon /> : <Sun />}
            </button>
            <a className="button small" href="/resume.pdf" download>
              Resume <Download size={16} />
            </a>
            <button className="mobile" onClick={open} aria-label="Menu">
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <dialog ref={dialog}>
        <div className="bar">
          <input
            aria-label="Search commands"
            placeholder="Search commands"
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
                  toggle(!light);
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
                Chennai, India
              </div>
              <h1>
                Vishal Yadav<span>.</span>
              </h1>
              <h2>
                Software Engineer <span>/</span> Applied AI
              </h2>
              <p>
                I build tools for learning, film discovery and hiring. Explore
                the code and design decisions behind each project.
              </p>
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
                <article key={x.repo}>
                  <Link href={"/projects/" + x.repo}>
                    {x.image ? (
                      <div className={"shot s" + x.image}>
                        <Image
                          src={"/" + x.image + ".png"}
                          alt={x.title + " interface"}
                          width={1360}
                          height={850}
                        />
                      </div>
                    ) : (
                      <div className={"blueprint bp" + i} aria-hidden="true">
                        <span>
                          {
                            [
                              "",
                              "",
                              "Hiring",
                              "Forecast",
                              "Research",
                              "Networking",
                              "Messaging",
                              "Collaboration",
                            ][i]
                          }
                        </span>
                        <b>
                          {
                            [
                              "",
                              "",
                              "01 → 02 → 03",
                              "",
                              "PDF → [1]",
                              "0x45  0x00",
                              "A ⇄ B",
                              "✎  +  ↗",
                            ][i]
                          }
                        </b>
                      </div>
                    )}
                    <h3>
                      {x.title} <ArrowUpRight />
                    </h3>
                  </Link>
                  <p>{x.summary}</p>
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
                    {x.live && <a href={x.live}>Live demo</a>}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
        <Coding />
        <section className="wrap blocky" id="skills">
          <h2>Technical skills</h2>
          <h3>AI &amp; machine learning</h3>
          <div className="tags">
            {Array.from(new Set(work.flatMap((x) => x.ai))).map((s) => (
              <button
                key={s}
                aria-pressed={s === skill}
                onClick={() => choose(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <h3>Languages, frameworks &amp; tools</h3>
          <div className="tags">
            {Array.from(new Set(work.flatMap((x) => x.stack))).map((s) => (
              <button
                key={s}
                aria-pressed={s === skill}
                onClick={() => choose(s)}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="evidence" aria-live="polite">
            <strong>Projects using {skill}</strong>
            {work
              .filter((x) => x.stack.includes(skill) || x.ai.includes(skill))
              .map((x) => (
                <Link
                  className="result"
                  key={x.repo}
                  href={"/projects/" + x.repo}
                >
                  {x.title}
                  <ArrowUpRight size={17} />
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
        <section className="wrap blocky" id="contact">
          <h2>Get in touch</h2>
          <a className="button primary" href={p.linkedin}>
            Connect on LinkedIn <ArrowUpRight size={18} />
          </a>
          <Social />
        </section>
      </main>
    </div>
  );
}
