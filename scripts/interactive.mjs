import { chromium } from "playwright";
import { strict as assert } from "node:assert";
import { readFile } from "node:fs/promises";
const { projects } = JSON.parse(await readFile("data/profile.json", "utf8"));
const base = process.env.PORTFOLIO_URL || "http://127.0.0.1:3291";
const b = await chromium.launch(
  process.env.CHROME_PATH
    ? { executablePath: process.env.CHROME_PATH }
    : { channel: "chrome" },
);
try {
  const p = await b.newPage({ reducedMotion: "reduce" });
  p.setDefaultTimeout(7000);
  const errors = [];
  p.on("pageerror", (e) => errors.push(e.message));
  const button = (name) => p.getByRole("button", { name, exact: true });
  const open = async (url) => {
    const r = await p.goto(base + url, { waitUntil: "load" });
    assert(r.ok(), url);
  };
  const sizes = async () => {
    for (const width of [320, 390, 768, 1366]) {
      await p.setViewportSize({ width, height: 860 });
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        p.url() + " at " + width,
      );
    }
  };
  await open("/");
  await p.waitForLoadState("networkidle", { timeout: 25000 });
  await button("Ask about Vishal").click();
  await p
    .locator("dialog[open]")
    .getByRole("button", { name: "Dynamic programming" })
    .click();
  await p
    .locator("dialog[open]")
    .getByText("Vishal Rangmanch", { exact: false })
    .first()
    .waitFor();
  await p.keyboard.press("Escape");
  await p.getByText("Submission trends", { exact: true }).click();
  await button("30 days").click();
  await p.getByText("2027 · planned", { exact: true }).click();
  await p.getByText(/I plan to deepen/).waitFor();
  const articles = await p
    .locator("#journal a")
    .evaluateAll((as) => as.map((a) => a.pathname));
  assert.equal(articles.length, 8);
  for (const path of articles) {
    await open(path);
    await sizes();
  }
  await open("/recruiter");
  await sizes();
  await button("Preview résumé").click();
  await p.locator("iframe").waitFor();
  await p.keyboard.press("Escape");
  console.log("Assistant, trends, timeline, notes and recruiter mode passed");
  for (const { repo, study } of projects) {
    await open("/projects/" + repo);
    await sizes();
    await button("Failure scenario").click();
    await button("Play trace").click();
    await p.locator(".flow blockquote").getByText(/3\/3/).waitFor();
    const lab = p.locator(".lab");
    assert(await lab.isVisible());
    if (repo === "movie-rec") {
      await button("Movie planner").click();
      await button("Full screen gallery").click();
      await p.keyboard.press("Escape");
      await button("Drama").click();
      assert.match(await lab.innerText(), /No pair/);
    }
    if (repo === "java-hireai-portal") {
      await button("Apply").click();
      await button("Apply").click();
      assert.match(await lab.innerText(), /Duplicate blocked/);
    }
    if (repo === "text-to-learn") {
      await button("recursion").click();
      assert.match(await lab.innerText(), /No matching/);
    }
    if (repo === "inkflow-whiteboard") {
      await button("Add diamond").click();
      assert.equal(await lab.locator("path").count(), 1);
    }
    if(study){
      await lab.locator("button").last().click()
      assert((await lab.locator("output").innerText()).length>0)
      console.log(repo,"interactive example OK")
      continue
    }
    const video = await p.request.get(base + "/demos/" + repo + ".mp4");
    assert(video.ok());
    assert((await video.body()).length > 10000);
    console.log(repo, "OK");
  }
  assert.equal((await p.goto(base + "/missing-page-test")).status(), 404);
  assert.deepEqual(errors, []);
} finally {
  await b.close();
}
