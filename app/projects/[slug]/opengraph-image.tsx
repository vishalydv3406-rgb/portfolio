import { ImageResponse } from "next/og";
import { work } from "../../work";
export function generateStaticParams() {
  return work.map((x) => ({ slug: x.repo }));
}
export default async function Card({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const x = work.find((x) => x.repo === slug)!;
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 80,
        background: "#111124",
        color: "#f5f5fa",
      }}
    >
      <div style={{ fontSize: 32, color: "#b9aafa" }}>
        Vishal Yadav / Engineering case study
      </div>
      <div style={{ fontSize: 76, marginTop: 32 }}>{x.title}</div>
      <div style={{ fontSize: 38, marginTop: 30 }}>{x.summary}</div>
    </div>,
    { width: 1200, height: 630 },
  );
}
