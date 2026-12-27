import "./style.css";
import "./showcase.css";
import "@fontsource-variable/inter/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import p from "../data/profile.json";
export const metadata = {
  metadataBase: new URL(
    process.env.SITE_URL ||
      "https://" +
        (process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000"),
  ),
  title: "Vishal Yadav | Software Engineer · Backend & Applied AI",
  description:
    "VIT Chennai computer science student building full-stack applications and applied AI systems. Explore my projects, evaluation results and resume.",
  alternates: { canonical: p.portfolio },
  openGraph: { images: ["/share"] },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("theme")==="light")document.documentElement.classList.add("light")}catch{}',
          }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: p.name,
              url: p.portfolio,
              sameAs: [p.github, p.linkedin, p.leetcode],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
