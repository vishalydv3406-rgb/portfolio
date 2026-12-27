import Link from "next/link";
import { work } from "../../work";
import { notFound } from "next/navigation";
import Image from "next/image";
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
  };
}
export default async function Project({ params }: Props) {
  const { slug } = await params,
    x = work.find((x) => x.repo === slug);
  if (!x) notFound();
  return (
    <main className="wrap detail">
      <Link href="/#projects">← Selected projects</Link>
      <h1>{x.title}</h1>
      <p>{x.summary}</p>
      <div className="links">
        <a href={p.github + "/" + slug}>GitHub ↗</a>
        {x.live && <a href={x.live}>Live demo ↗</a>}
      </div>
      {x.image && (
        <Image
          src={"/" + x.image + ".png"}
          alt={x.title + " application"}
          width={1360}
          height={850}
          priority
        />
      )}
      <h2>The problem</h2>
      <p>{x.problem}</p>
      <h2>Architecture</h2>
      <p>{[...x.stack, ...x.ai].join(" · ")}</p>
      <Flow steps={x.steps} />
      <h2>Implementation</h2>
      {x.bullets.map((b) => (
        <p key={b}>{b}</p>
      ))}
      <h2>Results and limitations</h2>
      <p>{x.result}</p>
      <h2>Next experiment</h2>
      <p>{x.next}</p>
    </main>
  );
}
