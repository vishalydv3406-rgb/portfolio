import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";
import { writeFile } from "node:fs/promises";
const b = await chromium.launch(
    process.env.CHROME_PATH
      ? { executablePath: process.env.CHROME_PATH }
      : { channel: "chrome" },
  ),
  context = await b.newContext(),
  p = await context.newPage(),
  origin = process.env.PORTFOLIO_URL || "http://127.0.0.1:3291";
try {
  const results = { widths: [], errors: [], axe: [], projects: [] };
  p.on("pageerror", (e) => results.errors.push(e.message));
  await p.goto(origin, { waitUntil: "networkidle" });
  const check = async () => {
    if (/\bcgpa\b|\brating\b|8\.35/i.test(await p.locator("body").innerText()))
      throw Error("Unexpected score");
  };
  await check();
  for (const [label, count] of [
    ["AI & ML", 4],
    ["Full stack", 5],
    ["Systems", 2],
    ["Live demos", 4],
    ["All", 8],
  ]) {
    await p.getByRole("button", { name: label, exact: true }).click();
    if ((await p.locator("article").count()) !== count) throw Error(label);
  }
  const note = p.locator(".quick").first();
  await note.locator("summary").click();
  await note.locator("p").waitFor();
  await note.locator("summary").click();
  await p.getByRole("button", { name: "Contests" }).click();
  await check();
  await p.getByRole("button", { name: "Activity" }).click();
  await p.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  for (const width of [1440, 1366, 1280, 1024, 768, 430, 390, 375, 320, 1920]) {
    await p.setViewportSize({ width, height: 900 });
    await p.waitForTimeout(180);
    results.widths.push([
      width,
      await p.evaluate(() => document.documentElement.scrollWidth),
    ]);
    if (width === 390 || width === 1440)
      await p.screenshot({ path: "reports/" + width + ".png", fullPage: true });
    if (width === 1440)
      await p.screenshot({
        path: "public/og.png",
        clip: { x: 0, y: 0, width: 1440, height: 756 },
      });
  }
  await p.setViewportSize({ width: 1366, height: 900 });
  for (const theme of ["dark", "light", "oled"]) {
    await p.waitForTimeout(500);
    const scan = await new AxeBuilder({ page: p })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
      .analyze();
    results.axe.push([
      theme,
      scan.violations.map((x) => [
        x.id,
        x.nodes.map((n) => n.target).slice(0, 5),
      ]),
    ]);
    await p.getByLabel("Toggle theme", { exact: true }).click();
  }
  await p.keyboard.press("Control+k");
  await p.locator("dialog[open] input").fill("Coding");
  await p.locator("dialog[open] a").click();
  await p.getByRole("button", { name: "PyTorch", exact: true }).click();
  await p
    .locator("#skills .result")
    .filter({ hasText: "Stock Market Analyzer" })
    .waitFor();
  await p.getByRole("button", { name: "RAG", exact: true }).click();
  await p
    .locator("#skills .result")
    .filter({ hasText: "Text to Learn" })
    .waitFor();
  const [d] = await Promise.all([
    p.waitForEvent("download"),
    p.locator("header a[download]").click(),
  ]);
  results.download = d.suggestedFilename();
  for (const href of await p
    .locator("article .links a:first-child")
    .evaluateAll((els) => els.map((e) => e.href))) {
    await p.goto(href, { waitUntil: "networkidle" });
    await check();
    await p.locator(".flow button").last().click();
    results.projects.push([
      href,
      await p.locator(".flow button").last().getAttribute("aria-pressed"),
    ]);
  }
  console.log(results);
  if (
    results.errors.length ||
    results.axe.some(([, errors]) => errors.length) ||
    results.widths.some(([w, s]) => s > w) ||
    results.projects.some(([, ok]) => ok !== "true")
  )
    process.exitCode = 1;
  await writeFile("reports/browser.json", JSON.stringify(results, null, 2));
} finally {
  await b.close();
}
