import { notes } from "./notes";
import p from "../data/profile.json";
export default function sitemap() {
  return [
    "",
    "/recruiter",
    ...notes.map((n) => "/journal/" + n.slug),
    ...p.projects.map((x) => "/projects/" + x.repo),
  ].map((path) => ({
    url:
      (process.env.SITE_URL ||
        "https://" +
          (process.env.VERCEL_PROJECT_PRODUCTION_URL || "localhost:3000")) +
      path,
  }));
}
