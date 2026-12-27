import Link from "next/link";
import { notes } from "../../notes";
import { notFound } from "next/navigation";
import { Progress } from "../../Extras";
import { ThemeButton } from "../../Theme";
import p from "../../../data/profile.json";
export const generateStaticParams = () => notes.map(({ slug }) => ({ slug }));
type Props = { params: Promise<{ slug: string }> };
async function find(params: Props["params"]) {
  const { slug } = await params;
  return notes.find((n) => n.slug === slug) ?? notFound();
}
export async function generateMetadata({ params }: Props) {
  const n = await find(params);
  return {
    title: n.title + " | Vishal Yadav",
    description: n.lead,
    alternates: { canonical: p.portfolio + "/journal/" + n.slug },
  };
}
export default async function Post({ params }: Props) {
  const n = await find(params),
    next = notes[(notes.indexOf(n) + 1) % notes.length];
  return (
    <main className="wrap detail post">
      <Progress />
      <div className="bar">
        <Link href="/#journal">← Engineering journal</Link>
        <ThemeButton />
      </div>
      <p className="eyebrow">{n.topic} / Vishal Yadav</p>
      <h1>{n.title}</h1>
      <p className="decision">{n.lead}</p>
      <p>{n.body}</p>
      <p>{n.rule}</p>
      <div className="sample">
        <small>Illustrative example</small>
        <pre tabIndex={0}>{n.code}</pre>
      </div>
      <h2>Try it</h2>
      <p>{n.test}</p>
      {n.repo && (
        <a href={"/projects/" + n.repo + "#playground"}>
          Explore the related project →
        </a>
      )}
      <footer>
        <a href={"/journal/" + next.slug}>Next · {next.title} →</a>
      </footer>
    </main>
  );
}
