import { z } from "zod";
const handle = (url, pattern) =>
  z.string().regex(pattern).parse(url).split("/").filter(Boolean).pop();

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
    cache: "no-store",
    signal: AbortSignal.timeout(12000),
  });
  if (!response.ok) throw Error("HTTP " + response.status);
  return response.json();
}
export async function leetcode(profile) {
  const username = handle(
    profile.leetcode,
    /^https:\/\/leetcode\.com\/u\/[\w-]+\/?$/,
  );
  const { errors, data } = await request("https://leetcode.com/graphql/", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: profile.leetcode },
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
export async function github(profile) {
  const login = handle(profile.github, /^https:\/\/github\.com\/[\w-]+\/?$/);
  const headers = {
    "User-Agent": "vishal-yadav-portfolio",
    Accept: "application/vnd.github+json",
  };
  const base = "https://api.github.com/users/" + login;
  const publicRepos = [];
  for (let page = 1; ; page++) {
    const batch = await request(
      base + "/repos?per_page=100&type=owner&page=" + page,
      { headers },
    );
    if (
      !Array.isArray(batch) ||
      batch.some((r) => r.private !== false || r.owner.login !== login)
    )
      throw Error("Unexpected GitHub repository response");
    publicRepos.push(...batch);
    if (batch.length < 100) break;
  }
  if (
    !publicRepos.length ||
    new Set(publicRepos.map((r) => r.id)).size !== publicRepos.length
  )
    throw Error("Incomplete GitHub response");
  const repositories = publicRepos.map((repo) => ({
    name: text.parse(repo.name),
    stars: n.parse(repo.stargazers_count),
    language: text.nullable().parse(repo.language),
    pushed: z.iso.datetime().nullable().parse(repo.pushed_at),
  }));
  return {
    login,
    repos: repositories.length,
    repositories,
    updated: timestamp(),
  };
}
