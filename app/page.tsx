import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Mail,
  GraduationCap,
} from "lucide-react";
import p from "../data/profile.json";
import { social } from "./work";
import { Copy } from "./Header";
import Projects from "./Projects";
import Skills from "./Skills";
import Coding from "./Coding";
import Ask from "./Ask";
import {Timeline} from "./History";
import {Status} from "./Status";
import {Resume} from "./Extras";
import {notes} from "./notes";
import Knot from "./Knot";
function Profiles() {
  return (
    <div className="profiles">
      {Object.entries(social).map(([name, url]) => (
        <a href={url} key={name}>
          {name}
          <ArrowUpRight size={15} />
        </a>
      ))}
    </div>
  );
}
export default function Page() {
  return (
    <main id="main">
      <div className="hero wrap">
        <div className="intro">
          <div className="available">
            <i />
            Open to software engineering internships
          </div>
          <h1>
            Vishal Yadav<span>.</span>
          </h1>
          <p className="title">
            Software Engineer <span> / </span> Backend &amp; Applied AI
          </p>
          <p className="lead">
            I build backend systems and AI tools, then test where they fall
            short. My projects trace missing payments, compare speech models and check tutor citations.
          </p>
          <div className="school">
            <GraduationCap size={18} />
            B.Tech CSE at VIT Chennai · Class of 2028
          </div>
          <div className="actions">
            <a href="#projects" className="btn primary">
              Explore projects <ArrowRight size={17} />
            </a>
            <a
              className="btn"
              href="/resume.pdf"
              download="Vishal-Yadav-Resume.pdf"
            >
              <Download size={16} />
              Download resume
            </a>
            <a href="#contact">
              Contact me <ArrowUpRight size={15} />
            </a>
          </div>
          <Profiles />
          <div className="quicklinks"><a className="recruit" href="/recruiter">Recruiter mode ↗</a><Ask /></div>
        </div>
        <Knot />
      </div>
      <Projects />
      <div className="wrap"><Status /></div>
      <Coding />
      <Skills />
      <section id="journal" className="wrap section">
        <h2>Engineering journal<span>.</span></h2>
        <div className="journal">{notes.map(n=><a key={n.slug} href={"/journal/"+n.slug}><small>{n.topic}</small><strong>{n.title} ↗</strong></a>)}</div>
      </section>
      <section id="about" className="wrap section reveal split">
        <div>
          <h2>
            About me<span>.</span>
          </h2>
          <p>
            I’m a computer science student at VIT Chennai. I like algorithms
            most when I can see the constraints. A movie night has a fixed end
            time, and a candidate can click Apply twice before the first request finishes.
          </p>
          <p>
            That’s what draws me to backend engineering and applied AI. I start
            with a simple baseline, test the edge cases and keep the results,
            even when the simpler approach wins.
          </p>
          <p>
            I’m continuing my software engineering studies with the Chai aur
            Code cohort and looking for an internship building backend services,
            full-stack applications or AI tools.
          </p>
        </div>
        <div id="education">
          <h3>Education &amp; journey</h3>
          <ol className="timeline">
            <li>
              <small>July 2024 – July 2028 · Expected</small>
              <b>{p.school}</b>
              {p.degree}
              <p>
                Algorithms, object-oriented programming, databases, operating
                systems and computer networks.
              </p>
            </li>
            <li>
              <small>2026</small>
              <b>From packets to prediction</b>I built a C++ capture reader,
              then explored search, recommendation systems and forecast
              evaluation in Python and JavaScript.
            </li>
            <li>
              <small>Now</small>
              <b>Chai aur Code cohort</b>Learning through hands-on development
              alongside other engineers.
            </li>
          </ol>
          <Timeline />
        </div>
      </section>
      <section className="wrap section reveal contact" id="contact">
        <div className="available">
          <i />
          Open to internships
        </div>
        <h2>
          Let’s build something useful<span>.</span>
        </h2>
        <div className="actions">
          <a href={"mailto:" + p.email}>
            <Mail size={19} />
            {p.email}
          </a>
          <Copy value={p.email} label="Copy email" />
          <a className="btn" download href="/resume.pdf">
            <Download size={16} />
            Download resume
          </a>
        </div>
        <Resume />
        <Profiles />
        <details className="privacy"><summary>Page analytics</summary><p>Production page views help me see which projects people read. The page counter logs only the page path and skips Do Not Track and Global Privacy Control requests. Questions and playground input stay in your browser.</p></details>
      </section>
      <div className="dock" role="navigation" aria-label="Quick links">
        <a href="#projects">Projects</a><a href="#journal">Journal</a><a href="/recruiter">Recruiter</a><a href="#contact">Contact</a>
      </div>
    </main>
  );
}
