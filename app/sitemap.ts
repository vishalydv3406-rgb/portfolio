import { origin, work } from "./work";
export default function sitemap() {
  return ["", ...work.map((x) => x.href)].map((path) => ({
    url: origin + path,
  }));
}
