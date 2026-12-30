import Link from "next/link";
import p from "../../data/profile.json";
import { work } from "../work";
import { Resume, Print } from "../Extras";
export const metadata = {
  title: "Vishal Yadav | Recruiter overview",
  alternates: { canonical: p.portfolio + "/recruiter" },
};
export default function Recruiter() {
  return (
    <main id="main" className="detail wrap hiring">
      <Link href="/">← Developer mode</Link>
      <h1>Vishal Yadav</h1>
      <p>
        VIT Chennai · B.Tech in Computer Science and Engineering · Expected July
        2028
      </p>
      <strong>
        Open to internships in backend engineering and applied AI.
      </strong>
      <div className="links">
        <a href="mailto:vishalydv3406@gmail.com">vishalydv3406@gmail.com</a>
        <a href={p.linkedin}>LinkedIn ↗</a>
        <a href={p.github}>GitHub ↗</a>
        <a href={p.leetcode}>LeetCode ↗</a>
      </div>
      <div className="actions">
        <a className="button primary" href="/resume.pdf" download>
          Download résumé
        </a>
        <Resume />
        <Print />
      </div>
      <h2>Selected work</h2>
      {work.slice(0,3).map((x) => (
        <section key={x.repo}>
          <h3>
            <a href={"/projects/" + x.repo}>{x.title} ↗</a>
          </h3>
          <p>{x.highlight}</p>
          <small>{x.stack.join(" · ")}</small>
        </section>
      ))}
      <footer>
        <Link href="/#projects">All {work.length} projects →</Link>
        <Link href="/#coding">Coding practice →</Link>
      </footer>
    </main>
  );
}
