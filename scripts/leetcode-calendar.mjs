import assert from "node:assert/strict";

// LeetCode keys calendar days by UTC midnight. Keep a Sunday-aligned grid.
export function parseCalendar(calendar, today) {
  const { streak, totalActiveDays: active, submissionCalendar } = calendar;
  const data = JSON.parse(submissionCalendar);
  assert.ok(data && typeof data === "object" && !Array.isArray(data));
  assert.ok(Number.isInteger(active) && active > 0, "Empty LeetCode calendar");
  assert.ok(Number.isInteger(streak) && streak >= 0 && streak <= active);
  const startDate = new Date(today);
  startDate.setUTCFullYear(startDate.getUTCFullYear() - 1);
  startDate.setUTCDate(startDate.getUTCDate() - startDate.getUTCDay());
  const counts = [];
  for (let day = startDate.getTime(); day <= Date.parse(today); day += 86400000) {
    const key = day / 1000;
    const count = Object.hasOwn(data, key) ? data[key] : 0;
    assert.ok(Number.isSafeInteger(count) && count >= 0);
    counts.push(count);
  }
  assert.equal(counts.filter(Boolean).length, active, "Incomplete LeetCode calendar");
  return { start: startDate.toISOString().slice(0, 10), end: today, counts, active, streak };
}

export async function refreshCalendar(fetchCalendar, today, pause) {
  const delays = [3000, 10000];
  for (let attempt = 0; ; attempt++) {
    try {
      return parseCalendar(await fetchCalendar(), today);
    } catch (error) {
      if (attempt === delays.length || /permission|HTTP (401|403|429)/i.test(error.message)) throw error;
      await pause(delays[attempt]);
    }
  }
}
