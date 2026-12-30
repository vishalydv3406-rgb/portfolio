import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
const read = (p) => JSON.parse(readFileSync("data/" + p + ".json"));
const p = read("profile"),
  s = read("stats");
test("projects have public repository evidence", () => {
  for (const x of p.projects)
    if (!x.privateSource) assert(s.github.repositories.some((r) => r.name === x.repo));
});
test("difficulty counts match", () => {
  const l = s.leetcode;
  assert.equal(l.solved, l.easy + l.medium + l.hard);
});
test("public profile and download", () => {
  assert(!p.phone && p.email.endsWith("@gmail.com"));
  assert(existsSync("public/resume.pdf"));
});

import { calendarLevels } from "./sources.mjs";
test("distinct routes and complete project evidence", () => {
  assert.equal(new Set(p.projects.map(x => x.repo)).size, p.projects.length);
  for (const x of p.projects) {
    assert(x.result && x.steps.length===3);
    if(x.privateSource) assert(x.live && !x.snippet && !x.path);
    else assert(x.path && x.line > 0 && x.snippet);
  }
});
test("calendar extraction rejects gaps and keeps the latest 26 weeks", () => {
  const cells = Array.from({length: 200}, (_, i) =>
    '<td data-date="' + new Date(Date.UTC(2025, 0, 1 + i)).toISOString().slice(0,10) + '" data-level="' + i % 5 + '"></td>');
  assert.equal(calendarLevels(cells.join("")).length, 182);
  assert.equal(calendarLevels(cells.join("")).at(-1).level, 4);
  cells.splice(80, 1);
  assert.deepEqual(calendarLevels(cells.join("")), []);
  assert.deepEqual(calendarLevels(""), []);
});
