import "./style.css";
import "@fontsource-variable/inter/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import p from "../data/profile.json";
export const metadata = {
  metadataBase: new URL(
    process.env.SITE_URL ||
      "https://" +
        (process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000"),
  ),
  title: "Vishal Yadav | Software Engineering Portfolio",
  description:
    "VIT Chennai computer science student building full-stack applications and applied AI systems. Explore my projects, evaluation results and resume.",
  openGraph: { images: ["/og.png"] },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: p.name,
              sameAs: [p.github, p.linkedin, p.leetcode],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
