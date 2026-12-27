import { readFile, writeFile, rename } from "node:fs/promises";
import { leetcode, github } from "./sources.mjs";
const profile = JSON.parse(await readFile("data/profile.json", "utf8"));
const path = "data/stats.json";
const cache = JSON.parse(await readFile(path, "utf8").catch(() => "{}"));
let changed = false;
await Promise.all(
  [leetcode, github].map(async (load) => {
    const key = load.name;
    if (
      Date.now() - Date.parse(cache[key]?.updated) < 43200000 &&
      !process.argv.includes("--force")
    )
      return;
    try {
      cache[key] = await load(profile);
      changed = true;
      console.log(key, cache[key].updated);
    } catch (error) {
      console.warn(
        key,
        "refresh skipped",
        error.message,
        error.cause?.code ?? "",
      );
      if (!cache[key]) process.exitCode = 1;
    }
  }),
);
if (changed && cache.leetcode && cache.github) {
  const tmp = path + "." + process.pid;
  await writeFile(tmp, JSON.stringify(cache, null, 2) + "\n");
  await rename(tmp, path);
}
