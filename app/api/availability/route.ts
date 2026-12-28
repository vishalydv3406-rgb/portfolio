import { work } from "../../work";
import p from "../../../data/profile.json";
export const revalidate = 86400;
export const dynamic = "force-static";
async function check(url: string) {
  try {
    let res = await fetch(url, {
      method: "HEAD",
      signal: AbortSignal.timeout(5000),
    });
    if (res.status === 405 || res.status === 501) {
      res = await fetch(url, { signal: AbortSignal.timeout(5000) });
      await res.body?.cancel();
    }
    return res.ok
      ? "reachable"
      : res.status === 404 || res.status === 410
        ? "missing"
        : "unverified";
  } catch {
    return "unverified";
  }
}
async function contributions() {
  try {
    const response = await fetch(
      "https://api.github.com/users/vishalydv3406-rgb/events/public?per_page=100",
      { signal: AbortSignal.timeout(5000) },
    );
    if (!response.ok) return {};
    const events = await response.json();
    const days: Record<string, number> = {};
    for (const e of events) {
      const day = String(e.created_at).slice(0, 10);
      if (/^\d{4}-\d{2}-\d{2}$/.test(day)) days[day] = (days[day] || 0) + 1;
    }
    return days;
  } catch {
    return {};
  }
}
export async function GET() {
  const [days, links] = await Promise.all([
    contributions(),
    Promise.all(
      work.map(async (x) => ({
        repo: x.repo,
        demo: x.live ? await check(x.live) : null,
        source: await check(p.github + "/" + x.repo),
      })),
    ),
  ]);
  return Response.json({ days, links, checked: new Date().toISOString() });
}
