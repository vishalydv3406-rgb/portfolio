"use client";
import { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Download,
  Menu,
  Moon,
  Search,
  Sun,
  X,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { sections, skills, social, work } from "./work";
export function Resume() {
  return (
    <a
      href="/resume.pdf"
      download="Vishal-Yadav-Resume.pdf"
      className="btn resume"
    >
      <Download size={17} />
      <span>Resume</span>
    </a>
  );
}
export function Copy({ value, label }: { value: string; label: string }) {
  const [status, set] = useState("");
  return (
    <button
      className="copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          set("Copied ✓");
        } catch {
          set("Select text to copy");
        }
        setTimeout(() => set(""), 2400);
      }}
      aria-live="polite"
    >
      {status || label}
    </button>
  );
}
export default function Header() {
  const path = usePathname(),
    home = path === "/",
    prefix = home ? "" : "/";
  const [active, mark] = useState(""),
    [q, query] = useState(""),
    [mobile, setMobile] = useState(false);
  const ref = useRef<HTMLDialogElement>(null),
    input = useRef<HTMLInputElement>(null);
  function theme() {
    const el = document.documentElement;
    const mode = el.dataset.theme === "light" ? "oled" : el.dataset.theme === "oled" ? "dark" : "light";
    // Avoid low-contrast intermediate colors when crossing light and dark palettes.
    el.classList.add("switching-theme");
    el.dataset.theme = mode;
    void el.offsetWidth;
    el.classList.remove("switching-theme");
    try {
      localStorage.setItem("vy-theme", mode);
    } catch {}
  }
  function open(menu = false) {
    query("");
    setMobile(menu);
    ref.current?.showModal();
    requestAnimationFrame(() => {
      if (!menu) input.current?.focus();
      else ref.current?.querySelector("a")?.focus();
    });
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      }
    }
    function scroll() {
      mark(
        home
          ? sections
              .filter(
                (s) =>
                  (document
                    .getElementById(s.toLowerCase())
                    ?.getBoundingClientRect().top ?? Infinity) <= 140,
              )
              .pop() || ""
          : "Projects",
      );
      if (
        home &&
        window.innerHeight + scrollY >=
          document.documentElement.scrollHeight - 4
      )
        mark("Contact");
    }
    const io = new IntersectionObserver((entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("entered");
          io.unobserve(e.target);
        }
      }),
    );
    document.querySelectorAll(".reveal").forEach((x) => io.observe(x));
    scroll();
    window.addEventListener("keydown", key);
    window.addEventListener("scroll", scroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", key);
      window.removeEventListener("scroll", scroll);
    };
  }, [home, path]);
  const commands = [
    ...["Home", ...sections, "Education"].map((s) => [
      s,
      prefix + "#" + (s === "Home" ? "top" : s.toLowerCase()),
      "Section",
    ]),
    ["Download resume", "/resume.pdf", "PDF"],
    ["Recruiter mode","/recruiter","Page"],
    ["Toggle theme", "#theme", "Action"],
    ...Object.entries(social).map(([s, url]) => [s, url, "Profile"]),
    ...work.map((x) => [x.title, x.href, "Project"]),
    ...skills.map((s) => [
      s,
      prefix + "#skill-" + encodeURIComponent(s),
      "Skill",
    ]),
  ];
  const results = commands.filter(([s, , type]) =>
    mobile
      ? type === "Section"
      : (s + " " + type).toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <div id="top" />
      <header>
        <div className="wrap bar">
          <a
            className="logo"
            href={prefix + "#top"}
            aria-label="VY — Vishal Yadav home"
          >
            <svg viewBox="0 0 48 40" width="46" height="40" aria-hidden>
              <path
                d="M3 7l10 26L24 7"
                stroke="currentColor"
                fill="none"
                strokeWidth="5"
              />
              <path
                d="M23 7l10 15L44 7M33 21v13"
                stroke="var(--accent)"
                strokeWidth="5"
                fill="none"
              />
            </svg>
          </a>
          <nav aria-label="Main">
            {sections.map((s) => (
              <a
                key={s}
                aria-current={active === s ? "location" : undefined}
                href={prefix + "#" + s.toLowerCase()}
              >
                {s}
              </a>
            ))}
          </nav>
          <div className="tools">
            <button
              aria-label="Search commands Ctrl K"
              className="search"
              onClick={() => open()}
            >
              <Search size={16} />
              <kbd>Ctrl K</kbd>
            </button>
            <button aria-label="Toggle theme" onClick={theme}>
              <Sun className="sun" />
              <Moon className="moon" />
            </button>
            <Resume />
            <button
              className="mobile"
              aria-label="Open navigation"
              onClick={() => open(true)}
            >
              <Menu />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={ref}
        aria-label={mobile ? "Navigation" : "Command palette"}
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
        onKeyDown={(e) => {
          const list = Array.from(ref.current!.querySelectorAll("a"));
          if (e.key === "Enter" && e.target === input.current) {
            e.preventDefault();
            list[0]?.click();
          }
          if (list.length && ["ArrowUp", "ArrowDown"].includes(e.key)) {
            e.preventDefault();
            const i = list.indexOf(e.target as HTMLAnchorElement);
            list[
              i < 0
                ? e.key === "ArrowUp"
                  ? list.length - 1
                  : 0
                : (i + (e.key === "ArrowDown" ? 1 : -1) + list.length) %
                  list.length
            ].focus();
          }
        }}
      >
        <div className="panel">
          <div className="bar">
            {mobile ? (
              <b>Navigation</b>
            ) : (
              <>
                <Search />
                <input
                  ref={input}
                  aria-label="Search commands"
                  placeholder="Find a project, skill or page"
                  value={q}
                  onChange={(e) => query(e.target.value)}
                />
              </>
            )}
            <button aria-label="Close" onClick={() => ref.current?.close()}>
              <X />
            </button>
          </div>
          <div className="options">
            {results.map(([s, url, t]) => (
              <a
                href={url}
                key={s + t}
                download={t === "PDF"}
                onClick={(e) => {
                  ref.current?.close();
                  if (url === "#theme") {
                    e.preventDefault();
                    theme();
                  }
                  if (t === "Skill" && home) {
                    e.preventDefault();
                    location.hash = url;
                    window.dispatchEvent(new Event("selectskill"));
                  }
                }}
              >
                {s}
                <small>
                  {t} <ArrowUpRight size={14} />
                </small>
              </a>
            ))}
            {!results.length && (
              <p role="status">No results. Try Python or Projects.</p>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
