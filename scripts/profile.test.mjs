import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const read = (p) => JSON.parse(readFileSync("data/" + p + ".json"));
const p = read("profile"),
  s = read("stats");
test("projects have public repository evidence", () => {
  for (const x of p.projects)
    assert(s.github.repositories.some((r) => r.name === x.repo));
});
test("difficulty counts match", () => {
  const l = s.leetcode;
  assert.equal(l.solved, l.easy + l.medium + l.hard);
});
test("public profile and download", () => {
  assert(!p.phone && !p.email);
  assert(existsSync("public/resume.pdf"));
});
