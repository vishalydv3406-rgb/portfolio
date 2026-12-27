import "./style.css";
import "./showcase.css";
import "./studio.css";
import Views from "./Views";
import Script from "next/script";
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
              'try{const theme=localStorage.getItem("theme");if(["light","oled"].includes(theme))document.documentElement.classList.add(theme)}catch{}',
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
        {process.env.VERCEL_ENV === "production" &&
          process.env.ENABLE_WEB_ANALYTICS !== "true" && <Views />}
        {process.env.ENABLE_WEB_ANALYTICS === "true" && (
          <Script src="/_vercel/insights/script.js" strategy="lazyOnload" />
        )}
      </body>
    </html>
  );
}
