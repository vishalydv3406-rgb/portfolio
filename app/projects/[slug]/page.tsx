import Link from "next/link";
import { work, origin } from "../../work";
import { notFound } from "next/navigation";
import Lab from "./Lab";
import {Gallery,Progress} from "../../Extras";
import Flow from "./Flow";
import { Copy } from "../../Header";
import Preview from "../../Preview";
import { Actions } from "../../Projects";
import { ArrowLeft, ArrowRight } from "lucide-react";
import sample from "../../../data/sample.json";
type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return work.map((x) => ({ slug: x.repo }));
}
export async function generateMetadata({ params }: Props) {
  const { slug } = await params,
    x = work.find((v) => v.repo === slug);
  if (!x) return {};
  const title = x.title + " · " + x.category + " | Vishal Yadav",
    description = x.summary + " " + x.highlight,
    images = [x.href + "/opengraph-image"];
  return {
    title,
    description,
    alternates: { canonical: x.href },
    openGraph: { title, description, url: x.href, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
const toc = {
  overview: "Overview",
  architecture: "Architecture",
  playground: "Playground",
  decisions: "Design decisions",
  code: "Source excerpt",
  results: "Results & limits",
  next: "Next steps",
};
function syntax(line: string) {
  return line
    .split(
      /("[^"]*"|'[^']*'|\b(?:if|def|const|let|for|function|in|throw|new|return|else|int|true|false|async|await|public|double|range|None)\b|\b\d+\b)/g,
    )
    .map((token, i) =>
      i % 2 ? (
        <span
          className={
            /^["']/.test(token)
              ? "literal"
              : /^\d/.test(token)
                ? "number"
                : "keyword"
          }
          key={i}
        >
          {token}
        </span>
      ) : (
        token
      ),
    );
}
export default async function Project({ params }: Props) {
  const { slug } = await params,
    x = work.find((v) => v.repo === slug);
  if (!x) notFound();
  const next = work[(x.rank + 1) % work.length];
  return (
    <main id="main" className="wrap detail">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareSourceCode",
            name: x.title,
            description: x.summary,
            codeRepository: x.source,
            url: origin + x.href,
            contributor: { "@id": origin + "/#vishal" },
            programmingLanguage: x.stack[0],
          }),
        }}
      />
      <Link href="/#projects" className="back">
        <ArrowLeft size={16} />
        Back to projects
      </Link>
      <div className="meta">
        Case study {String(x.rank + 1).padStart(2,"0")} / {x.category}
      </div>
      <h1>
        {x.title}
        <span>.</span>
      </h1>
      <p className="lead">{x.summary}</p>
      <Actions x={x} detail />
      <Progress /><a className="recruit" href="#playground">Try playground ↓</a>
      <div className="article-layout">
        <aside>
          <nav aria-label="Case study contents">
            <small>On this page</small>
            {Object.entries(toc).filter(([id])=>id!=="code"||x.source).map(([id, label]) => (
              <a key={id} href={"#" + id}>
                {label}
              </a>
            ))}
          </nav>
        </aside>
        <article>
          <Preview x={x} detail />
          <Gallery slug={slug} />
          <section id="overview">
            <h2>The problem</h2>
            <p>{x.problem}</p>
            <h3>My contribution</h3>
            <p>{x.role}</p>
            {x.index === 1 && (
              <a
                className="more"
                href="https://github.com/master-temp/movie-rec"
              >
                Original movie-rec repository ↗
              </a>
            )}
            <ul>
              {x.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </section>
          <section id="architecture">
            <h2>Architecture</h2>
            <p className="stack">
              {Array.from(new Set([...x.stack, ...x.ai])).join(" · ")}
            </p>
            <Flow key={slug} slug={slug} steps={x.steps} />
          </section>
          <h2 className="labtitle">Playground</h2>
          <Lab key={slug} slug={slug} />
          {!x.study && <details className="walkthrough"><summary>Watch the silent playground walkthrough</summary>
            <video controls playsInline muted preload="none" aria-label={x.title + " sample playground walkthrough"} src={"/demos/" + slug + ".mp4"} />
          </details>}
          <section id="decisions">
            <h2>Design decisions</h2>
            <p>{x.implementation}</p>
            <h3>Trade-offs</h3>
            <p>{x.decision}</p>
          </section>
          {x.source && <section id="code">
            <h2>Inside the implementation</h2>
            <div className="codebox">
              <div className="bar">
                <a
                  href={
                    x.source +
                    "/blob/" +
                    (x.visual === "packet"
                      ? "cursor/vishal-packet-inspector-rebrand"
                      : "main") +
                    "/" +
                    x.path +
                    "#L" +
                    x.line
                  }
                >
                  {x.path.split("/").pop()} · L{x.line} ↗
                </a>
                <Copy value={x.snippet} label="Copy code" />
              </div>
              <pre tabIndex={0} aria-label="Code excerpt">
                <code>
                  {x.snippet.split("\n").map((line, i) => (
                    <span className="code-line" key={i}>
                      {syntax(line)}
                      {"\n"}
                    </span>
                  ))}
                </code>
              </pre>
            </div>
            {x.visual === "packet" && (
              <details>
                <summary>Complete sample output</summary>
                <pre>{sample.packet}</pre>
              </details>
            )}
          </section>}
          <section id="results">
            <h2>Results &amp; limitations</h2>
            <p>{x.testing}</p>
            <p>{x.result}</p>
            {x.index === 2 && (
              <p>
                Keyword overlap and semantic similarity do not predict hiring decisions. The hosted API may take time to wake up.
              </p>
            )}
            {x.index === 3 && (
              <a
                className="more"
                href={x.source + "/blob/main/results/comparisons.csv"}
              >
                View evaluation data ↗
              </a>
            )}
          </section>
          <section id="next">
            <h2>Next steps</h2>
            <p>{x.next}</p>
          </section>
          <Link href={next.href} className="next">
            <small>Next project</small>
            <b>
              {next.title}
              <ArrowRight />
            </b>
          </Link>
        </article>
      </div>
    </main>
  );
}
