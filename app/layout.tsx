import Link from "next/link";
import "./style.css";
import p from "../data/profile.json";
import Header from "./Header";
import { origin, social } from "./work";
const title = "Vishal Yadav | Software Engineer & Applied AI Developer";
const description =
  "Explore Vishal Yadav’s backend systems, applied AI and full-stack projects, with source code, benchmarks and a downloadable résumé.";
export const metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", images: ["/og.png"] },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};
export default function Root({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              'try{if(localStorage.getItem("vy-theme")==="light")document.documentElement.dataset.theme="light"}catch{}',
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
              "@id": origin + "/#vishal",
              name: p.name,
              url: origin,
              sameAs: Object.values(social),
              affiliation: { "@type": "CollegeOrUniversity", name: p.school },
            }),
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <footer className="wrap">
          <span>
            © {new Date().getFullYear()} {p.name}
          </span>
          <Link href="/#projects">Projects</Link>
          <Link href="/#contact">Contact</Link>
          <a href="#top">Back to top ↑</a>
        </footer>
      </body>
    </html>
  );
}
