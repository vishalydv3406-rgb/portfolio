import Lab from "./Lab";
import { Gallery, Progress } from "../../Extras";
import Link from "next/link";
import { work } from "../../work";
import { notFound } from "next/navigation";
import Preview, { highlights } from "../../Preview";
import { ThemeButton } from "../../Theme";
import Snippet from "./Snippet";
import p from "../../../data/profile.json";
import Flow from "./Flow";
export function generateStaticParams() {
  return work.map((x) => ({ slug: x.repo }));
}
type Props = { params: Promise<{ slug: string }> };
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  return {
    title: work.find((x) => x.repo === slug)?.title + " | Vishal Yadav",
    description: work.find((x) => x.repo === slug)?.summary,
    alternates: { canonical: p.portfolio + "/projects/" + slug },
  };
}
export default async function Project({ params }: Props) {
  const { slug } = await params,
    x = work.find((x) => x.repo === slug);
  if (!x) notFound();
  return (
    <main className="wrap detail">
      <Progress />
      <div className="bar">
        <Link href="/#projects">← Selected projects</Link>
        <ThemeButton />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareSourceCode",
            name: x.title,
            description: x.summary,
            codeRepository: p.github + "/" + slug,
          }),
        }}
      />
      <h1>{x.title}</h1>
      <p>{x.summary}</p>
      <div className="links">
        <a href={p.github + "/" + slug}>GitHub ↗</a>
        {x.live && <a href={x.live}>Live demo ↗</a>}
      </div>
      <a className="button primary" href="#playground">
        Try playground ↓
      </a>
      {x.image && x.image !== "text" ? (
        <Gallery slug={slug} />
      ) : (
        <div className="case-visual">
          <Preview project={x} />
        </div>
      )}
      <p className="decision">{highlights[slug]}</p>
      <div className="links">
        <a href="#architecture">Architecture</a>
        <a href="#implementation">Implementation</a>
        <a href="#results">Results</a>
      </div>
      <h2>The problem</h2>
      <p>{x.problem}</p>
      <h2 id="architecture">Architecture</h2>
      <p>{Array.from(new Set([...x.stack, ...x.ai])).join(" · ")}</p>
      <Flow key={slug} slug={slug} steps={x.steps} />
      <h2>Playground</h2>
      <Lab key={slug} slug={slug} />
      <details className="walkthrough">
        <summary>Watch the silent playground walkthrough</summary>
        <video
          controls
          playsInline
          muted
          preload="none"
          aria-label={x.title + " sample playground walkthrough"}
          src={"/demos/" + slug + ".mp4"}
        />
      </details>
      <h2 id="implementation">Implementation</h2>
      {x.bullets.map((b) => (
        <p key={b}>{b}</p>
      ))}
      <Snippet slug={slug} />
      <h2 id="results">Results and limitations</h2>
      <p>{x.result}</p>
      <h2>Next experiment</h2>
      <p>{x.next}</p>
      <footer>
        <Link href="/#projects">All projects</Link>
        <Link
          href={"/projects/" + work[(work.indexOf(x) + 1) % work.length].repo}
        >
          Next project →
        </Link>
      </footer>
    </main>
  );
}
