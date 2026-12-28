import { getCache } from "@vercel/functions";
import fallback from "../../../data/stats.json";
import profile from "../../../data/profile.json";
import { leetcode, github } from "../../../scripts/sources.mjs";
import { daily } from "../../../scripts/daily.mjs";

export const dynamic = "force-dynamic";
export const preferredRegion = "iad1";
export const maxDuration = 45;

async function accepted() {
  const res = await fetch("https://leetcode.com/graphql/", {
    method: "POST",
    cache: "no-store",
    headers: { "Content-Type": "application/json", Referer: profile.leetcode },
    signal: AbortSignal.timeout(6500),
    body: JSON.stringify({
      query:
        "query recent($u:String!){recentAcSubmissionList(username:$u,limit:5){title titleSlug timestamp}}",
      variables: { u: fallback.leetcode.username },
    }),
  });
  if (!res.ok) throw Error("Submission feed unavailable");
  const data = await res.json();
  const list = data.data?.recentAcSubmissionList;
  if (!Array.isArray(list)) throw Error("No recent submissions");
  return {
    updated: new Date().toISOString(),
    items: list
      .filter(
        (r) =>
          typeof r.title === "string" &&
          /^[a-z0-9-]+$/.test(r.titleSlug) &&
          /^\d{10}$/.test(String(r.timestamp)),
      )
      .map((r) => ({
        title: r.title,
        slug: r.titleSlug,
        date: new Date(+r.timestamp * 1000).toISOString().slice(0, 10),
      })),
  };
}
async function refresh() {
  const cache = getCache({ namespace: "vishal-yadav-3406-stats-v2" });
  const [lc, recent, gh] = await Promise.all([
    daily(cache, "leetcode", fallback.leetcode, () => leetcode(profile)),
    daily(
      cache,
      "recent",
      { updated: "1970-01-01T00:00:00Z", items: [] },
      accepted,
    ),
    daily(cache, "github", fallback.github, () => github(profile)),
  ]);
  return {
    leetcode: { ...lc, recent: recent.items },
    github: {
      repos: gh.repos,
      repositories: gh.repositories,
      activity: gh.activity ?? [],
      breakdown: gh.repositories.reduce(
        (out: Record<string, number>, r: { language: string | null }) => {
          if (r.language) out[r.language] = (out[r.language] ?? 0) + 1;
          return out;
        },
        {},
      ),
      recent: [...gh.repositories]
        .sort((a, b) => (b.pushed ?? "").localeCompare(a.pushed ?? ""))
        .slice(0, 3),
      updated: gh.updated,
      stars: gh.repositories.reduce(
        (n: number, r: { stars: number }) => n + r.stars,
        0,
      ),
      languages: new Set(
        gh.repositories
          .map((r: { language: string | null }) => r.language)
          .filter(Boolean),
      ).size,
    },
  };
}

let pending: ReturnType<typeof refresh> | undefined;
export async function GET() {
  pending ??= refresh().finally(() => {
    pending = undefined;
  });
  return Response.json(await pending, {
    headers: { "Cache-Control": "no-store" },
  });
}
