import { ImageResponse } from "next/og";
import { work } from "../../work";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export default async function Image({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params,
    x = work.find((v) => v.repo === slug);
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        background: "#08090d",
        color: "#f5f5f7",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: 80,
      }}
    >
      <div style={{ fontSize: 34, color: "#a78bfa" }}>
        VY / Vishal Yadav · Engineering case study
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 80, letterSpacing: -4 }}>{x?.title}</div>
        <div style={{ fontSize: 37, marginTop: 26, color: "#c7c7d2" }}>
          {x?.summary}
        </div>
      </div>
      <div style={{ fontSize: 30, color: "#60a5fa" }}>{x?.category}</div>
    </div>,
    size,
  );
}
