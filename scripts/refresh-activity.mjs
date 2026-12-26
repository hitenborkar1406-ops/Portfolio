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

const file = new URL("../index.html", import.meta.url);
const page = await readFile(file, "utf8");
const block = /(<script type="application\/json" id="activityData">)([\s\S]*?)(<\/script>)/;
const previous = JSON.parse(page.match(block)[2]);

async function githubActivity() {
  const [html, profile] = await Promise.all([
    request(`https://github.com/users/${githubUser}/contributions`).then(r => r.text()),
    request(`https://api.github.com/users/${githubUser}`).then(r => r.json()),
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
  return { start, end: today, github };
}

async function leetQuery(fields) {
  const response = await request("https://leetcode.com/graphql/", {
    method: "POST",
    headers: { "Content-Type": "application/json", Referer: `https://leetcode.com/u/${leetcodeUser}/` },
    body: JSON.stringify({
      query: `query Activity($username: String!) { matchedUser(username: $username) { username ${fields} } }`,
      variables: { username: leetcodeUser }
    }),
  });
  const result = await response.json();
  const user = result.data?.matchedUser;
  if (!user) throw new Error(result.errors?.[0]?.message || "LeetCode profile unavailable");
  assert.equal(user.username, leetcodeUser);
  return user;
}

async function totals() {
  const { submitStatsGlobal } = await leetQuery(
    "submitStatsGlobal { acSubmissionNum { difficulty count submissions } totalSubmissionNum { difficulty submissions } }"
  );
  const accepted = level => submitStatsGlobal.acSubmissionNum.find(row => row.difficulty === level);
  const attempts = submitStatsGlobal.totalSubmissionNum.find(row => row.difficulty === "All").submissions;
  const [solved, easy, medium, hard] = ["All","Easy","Medium","Hard"].map(level => accepted(level).count);
  assert.ok([solved, easy, medium, hard].every(n => Number.isInteger(n) && n >= 0));
  assert.equal(solved, easy + medium + hard);
  const rate = 100 * accepted("All").submissions / attempts;
  assert.ok(rate >= 0 && rate <= 100);
  return { solved, easy, medium, hard, acceptance: rate.toFixed(1), totalsDate: today };
}

async function calendar() {
  const { userCalendar } = await leetQuery("userCalendar { streak totalActiveDays submissionCalendar }");
  const { streak, totalActiveDays: active } = userCalendar;
  const data = JSON.parse(userCalendar.submissionCalendar);
  const startDate = new Date(today);
  startDate.setUTCFullYear(startDate.getUTCFullYear() - 1);
  startDate.setUTCDate(startDate.getUTCDate() - startDate.getUTCDay());
  const counts = [];
  for (let day = startDate.getTime(); day <= Date.parse(today); day += dayMs) {
    counts.push(data[day / 1000] ?? 0);
  }
  assert.ok(counts.every(n => Number.isInteger(n) && n >= 0));
  assert.equal(counts.filter(Boolean).length, active);
  assert.ok(Number.isInteger(streak));
  return { start: startDate.toISOString().slice(0,10), end: today, counts, active, streak };
}

async function repositories() {
  const names = ["SMART_TRAFFIC_MANAGEMENT_SYSTEM", "hexagon-new", "IPL_CRUNCH", "VEHICLE-RENTAL-SYSTEM", "DSA", "Portfolio"];
  const list = await (await request(`https://api.github.com/users/${githubUser}/repos?per_page=100`)).json();
  const selected = list.filter(repo => names.includes(repo.name) && !repo.private).map(repo => ({
    name: repo.name, language: repo.language || "Mixed", pushed: repo.pushed_at.slice(0, 10)
  })).sort((a,b) => b.pushed.localeCompare(a.pushed));
  assert.ok(selected.length);
  return selected;
}

// A restricted calendar must not replace real submissions with zeros, or block other sources.
const snapshot = { ...previous, leetcode: {
  start: previous.start, end: previous.end, totalsDate: previous.end, ...previous.leetcode
}};
const results = await Promise.allSettled([githubActivity(), totals(), calendar(), repositories()]);
for (const [i, result] of results.entries()) {
  if (result.status === "rejected") {
    console.warn(["GitHub", "LeetCode totals", "LeetCode calendar", "Repositories"][i],
      "retaining previous data:", result.reason.message);
  } else if (i === 0) Object.assign(snapshot, result.value);
  else if (i === 3) snapshot.repositories = result.value;
  else Object.assign(snapshot.leetcode, result.value);
}
assert.ok(results.slice(0,3).some(r => r.status === "fulfilled"), "No activity source available");
const json = JSON.stringify(snapshot).replaceAll("<", "\\u003c");
await writeFile(file, page.replace(block, (_, open, old, close) => open + json + close));
console.log(`GitHub ${snapshot.end}: ${snapshot.github.total}. LeetCode ${snapshot.leetcode.totalsDate}: ${snapshot.leetcode.solved} solved. Calendar through ${snapshot.leetcode.end}.`);
