import { getCache } from "@vercel/functions";
import fallback from "../../../data/stats.json";
import profile from "../../../data/profile.json";
import { leetcode, github } from "../../../scripts/sources.mjs";
import { daily } from "../../../scripts/daily.mjs";

export const dynamic = "force-dynamic";
export const preferredRegion = "iad1";
export const maxDuration = 45;

async function refresh() {
  const cache = getCache({ namespace: "vishal-yadav-3406-stats-v1" });
  const [lc, gh] = await Promise.all([
    daily(cache, "leetcode", fallback.leetcode, () => leetcode(profile)),
    daily(cache, "github", fallback.github, () => github(profile)),
  ]);
  return {
    leetcode: lc,
    github: {
      repos: gh.repos,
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
