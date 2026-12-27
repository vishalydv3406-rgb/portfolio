import { readFile, writeFile, rename } from "node:fs/promises";
import { z } from "zod";
const profile = JSON.parse(await readFile("data/profile.json", "utf8"));
const path = "data/stats.json";
const handle = (url, pattern) =>
  z.string().regex(pattern).parse(url).split("/").filter(Boolean).pop();
const cache = JSON.parse(await readFile(path, "utf8").catch(() => "{}"));
const n = z.number().int().nonnegative();
const text = z.string().min(1).max(180);
const timestamp = () => new Date().toISOString();
const query = `query user($u:String!){
  matchedUser(username:$u){ username  badges{name}
    submitStatsGlobal{acSubmissionNum{difficulty count}}
    userCalendar{ totalActiveDays streak submissionCalendar }
    tagProblemCounts{advanced{tagName problemsSolved} intermediate{tagName problemsSolved} fundamental{tagName problemsSolved}}
  }
  userContestRanking(username:$u){attendedContestsCount}
  userContestRankingHistory(username:$u){attended problemsSolved totalProblems contest{title startTime}}
}`;
async function request(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw Error("HTTP " + response.status);
  return response.json();
}
async function leetcode() {
  const username = handle(
    profile.leetcode,
    /^https:\/\/leetcode\.com\/u\/[\w-]+\/?$/,
  );
  const { errors, data } = await request("https://leetcode.com/graphql/", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables: { u: username } }),
  });
  if (errors) throw Error(errors[0].message);
  const user = data.matchedUser;
  z.literal(username).parse(user.username);
  const [solved, easy, medium, hard] = ["All", "Easy", "Medium", "Hard"].map(
    (d) =>
      n.parse(
        user.submitStatsGlobal.acSubmissionNum.find(
          (item) => item.difficulty === d,
        )?.count,
      ),
  );
  if (easy + medium + hard !== solved || !solved)
    throw Error("Inconsistent totals");
  const topics = z
    .array(z.object({ tagName: text, problemsSolved: n }))
    .nonempty()
    .parse(Object.values(user.tagProblemCounts).flat())
    .sort((a, b) => b.problemsSolved - a.problemsSolved);
  const { totalActiveDays, streak, submissionCalendar } = user.userCalendar;
  const calendar = z
    .record(z.string().regex(/^\d{10}$/), n)
    .parse(JSON.parse(submissionCalendar));
  const contests = z
    .array(
      z.object({
        problemsSolved: n,
        totalProblems: n,
        contest: z.object({ title: text, startTime: n }),
      }),
    )
    .nonempty()
    .parse(data.userContestRankingHistory.filter((x) => x.attended))
    .sort((a, b) => a.contest.startTime - b.contest.startTime);
  const { attendedContestsCount } = data.userContestRanking;
  if (contests.length !== attendedContestsCount)
    throw Error("Incomplete contest history");
  return {
    username,
    solved,
    easy,
    medium,
    hard,
    contests,
    activeDays: n.parse(totalActiveDays),
    streak: n.parse(streak),
    calendar,
    topics,
    badges: z.array(text).parse(user.badges.map((b) => b.name)),
    updated: timestamp(),
  };
}
async function github() {
  const login = handle(profile.github, /^https:\/\/github\.com\/[\w-]+\/?$/);
  const user = await request("https://api.github.com/users/" + login);
  z.literal(login).parse(user.login);
  const publicRepos = await request(
    "https://api.github.com/users/" + login + "/repos?per_page=100&type=owner",
  );
  if (publicRepos.length !== user.public_repos)
    throw Error("Incomplete repository list");
  const repositories = publicRepos.map((repo) => ({
    name: text.parse(repo.name),
    stars: n.parse(repo.stargazers_count),
    language: text.nullable().parse(repo.language),
    pushed: z.iso.datetime().parse(repo.pushed_at),
  }));
  return {
    login,
    repos: n.parse(user.public_repos),
    repositories,
    updated: timestamp(),
  };
}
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
      cache[key] = await load();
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
