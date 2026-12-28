import {notes} from "./notes";
import { origin, work } from "./work";
export default function sitemap() {
  return ["", "/recruiter", ...notes.map(n=>"/journal/"+n.slug), ...work.map((x) => x.href)].map((path) => ({
    url: origin + path,
  }));
}
