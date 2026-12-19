// Fetch both public profiles before replacing the static snapshot in index.html.
import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import { JSDOM } from "jsdom";

const githubUser = "hitenborkar1406-ops";
const leetcodeUser = "Hiten-1406";
const dayMs = 86_400_000;
const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());

async function request(url, options) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000), ...options });
  if (!response.ok) throw new Error(`${url} returned HTTP ${response.status}`);
  return response;
}

const [html, profile, result] = await Promise.all([
  request(`https://github.com/users/${githubUser}/contributions`).then(r => r.text()),
  request(`https://api.github.com/users/${githubUser}`).then(r => r.json()),
  request("https://leetcode.com/graphql/", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: `https://leetcode.com/u/${leetcodeUser}/` },
    body: JSON.stringify({
      query: `query Activity($username: String!) {
        matchedUser(username: $username) {
          username
          submitStatsGlobal {
            acSubmissionNum { difficulty count submissions }
            totalSubmissionNum { difficulty submissions }
          }
          userCalendar { streak totalActiveDays submissionCalendar }
        }
      }`,
      variables: { username: leetcodeUser },
    }),
  }).then(r => r.json()),
]);

const doc = new JSDOM(html).window.document;
const counts = new Map();
for (const tip of doc.querySelectorAll("tool-tip[for]")) {
  const match = tip.textContent.trim().match(/^(No|[\d,]+) contributions? on /i);
  if (match) counts.set(tip.getAttribute("for"), Number(match[1].replaceAll(",", "")) || 0);
}
const days = Array.from(doc.querySelectorAll("td[data-date]"), cell => ({
  date: cell.dataset.date,
  count: counts.get(cell.id),
  level: Number(cell.dataset.level),
})).sort((a, b) => a.date.localeCompare(b.date));

assert.equal(profile.login, githubUser);
assert.ok(Number.isInteger(profile.public_repos));
assert.ok(days.length >= 365 && days.length <= 372);
assert.equal(days.at(-1).date, today, "GitHub calendar is not current yet");
const start = days[0].date;
assert.equal(new Date(start).getUTCDay(), 0);
const github = { repos: profile.public_repos, total: 0, current: 0, longest: 0, counts: [], levels: [] };
for (const [i, day] of days.entries()) {
  assert.equal(Date.parse(day.date), Date.parse(start) + i * dayMs);
  assert.ok(Number.isInteger(day.count) && day.count >= 0 && Number.isInteger(day.level) && day.level >= 0 && day.level <= 4);
  github.counts.push(day.count);
  github.levels.push(day.level);
  github.total += day.count;
  github.current = day.count ? github.current + 1 : 0;
  github.longest = Math.max(github.longest, github.current);
}
const reported = doc.querySelector("#js-contribution-activity-description").textContent.trim().split(/\s/)[0];
assert.equal(github.total, Number(reported.replaceAll(",", "")));

const user = result.data?.matchedUser;
assert.equal(user?.username, leetcodeUser, "LeetCode profile unavailable");
const { acSubmissionNum, totalSubmissionNum } = user.submitStatsGlobal;
const accepted = difficulty => acSubmissionNum.find(row => row.difficulty === difficulty);
const attempts = totalSubmissionNum.find(row => row.difficulty === "All").submissions;
const calendar = JSON.parse(user.userCalendar.submissionCalendar);
const leetcode = {
  solved: accepted("All").count,
  easy: accepted("Easy").count,
  medium: accepted("Medium").count,
  hard: accepted("Hard").count,
  acceptance: (100 * accepted("All").submissions / attempts).toFixed(1),
  streak: user.userCalendar.streak,
  active: user.userCalendar.totalActiveDays,
  counts: days.map(day => calendar[Date.parse(day.date) / 1000] ?? 0),
};
assert.equal(leetcode.solved, leetcode.easy + leetcode.medium + leetcode.hard);
assert.ok(leetcode.counts.every(n => Number.isInteger(n) && n >= 0));
assert.equal(leetcode.counts.filter(Boolean).length, leetcode.active);
assert.ok(Number.isInteger(leetcode.streak) && attempts > 0);

const file = new URL("../index.html", import.meta.url);
const page = await readFile(file, "utf8");
const block = /(<script type="application\/json" id="activityData">)[\s\S]*?(<\/script>)/;
assert.match(page, block);
const json = JSON.stringify({ start, end: today, github, leetcode }).replaceAll("<", "\\u003c");
await writeFile(file, page.replace(block, (_, open, close) => open + json + close));
console.log(`Through ${today}: ${github.total} GitHub contributions, ${leetcode.solved} LeetCode problems solved.`);
