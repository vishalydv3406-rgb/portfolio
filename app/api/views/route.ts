import { work } from "../../work";
import { notes } from "../../notes";
const routes = new Set([
  "/",
  "/recruiter",
  ...work.map((x) => "/projects/" + x.repo),
  ...notes.map((x) => "/journal/" + x.slug),
]);
export async function POST(request: Request) {
  if (
    request.headers.get("sec-fetch-site") !== "same-origin" ||
    request.headers.get("dnt") === "1" ||
    request.headers.get("sec-gpc") === "1"
  )
    return new Response(null, { status: 204 });
  const path = request.headers.get("x-portfolio-page") || "";
  if (!routes.has(path)) return new Response(null, { status: 400 });
  console.info(JSON.stringify({ event: "portfolio_view", path }));
  return new Response(null, { status: 204 });
}
