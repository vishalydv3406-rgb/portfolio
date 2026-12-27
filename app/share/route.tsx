import { ImageResponse } from "next/og";
export const dynamic = "force-static";
export function GET() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        background: "#09090e",
        color: "white",
        width: "100%",
        height: "100%",
        padding: 88,
        justifyContent: "center",
      }}
    >
      <div style={{ display: "flex", color: "#afa5ff", fontSize: 32 }}>
        VIT CHENNAI / CSE 2028
      </div>
      <div
        style={{
          display: "flex",
          fontSize: 120,
          letterSpacing: -6,
          marginTop: 44,
        }}
      >
        Vishal Yadav<span style={{ color: "#afa5ff" }}>.</span>
      </div>
      <div style={{ display: "flex", fontSize: 46, marginTop: 24 }}>
        Backend Engineering &amp; Applied AI
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
