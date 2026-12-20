import assert from "node:assert/strict";
import test from "node:test";
import { machidaEmperorResult as match, machidaEmperorPhases as phases } from "../mock/top-machida-emperor-result.ts";
import { matches, getArchiveMatches, getRecentFinishedMatch } from "../mock/matches.ts";
import { topFixtures } from "./top-fixtures.ts";
import { getUpcomingFixtures } from "./fixture-selectors.ts";

test("match, schedule and archive", () => {
  assert.deepEqual([match.homeScore, match.awayScore], [3, 2]);
  assert.equal(match.officialRecord.attendance, 3003);
  assert.equal(matches.filter(m => m.id === match.id).length, 1);
  assert.equal(getArchiveMatches().filter(m => m.id === match.id).length, 1);
  assert.equal(getRecentFinishedMatch().id, "sched-kashima-away");
  assert.equal(getUpcomingFixtures(topFixtures, new Date("2026-12-20T00:00:00+09:00"))[0].id, "sched-urawa-2027");
  assert.ok(match.goals.every(goal => !("assist" in goal)));
});
test("observed phase positions, numbers and substitutions", () => {
  const cases = [
    { side: "away" as const, at: [0,60,69], labels: ["開始","60分","69分"], expected: [[21,40,96,36,15,24,2,8,7,11,45],[21,40,29,36,15,24,2,8,42,38,45],[21,40,29,36,15,30,42,8,38,45,27]] },
    { side: "home" as const, at: [0,45,69,80,87], labels: ["開始","HT直後","69分","80分","87分"], expected: [[1,3,24,6,7,18,31,34,8,23,99],[1,3,24,50,7,18,23,6,8,14,99],[1,3,24,50,7,18,23,6,8,14,15],[1,3,24,50,7,18,23,6,20,14,15],[1,4,24,50,7,18,23,6,20,14,15]] },
  ];
  for (const c of cases) {
    assert.deepEqual(phases[c.side].map(p => p.label), c.labels);
    const team = match.actualLineups[c.side];
    for (const [i, phase] of phases[c.side].entries()) {
      const players = phase.lineup.starters;
      assert.deepEqual(players.map(p => p.number), c.expected[i]);
      assert.equal(new Set(players.map(p => p.number)).size, 11);
      assert.equal(phase.lineup.formation, c.side === "home" ? "3-4-2-1" : "4-4-2");
      const present = new Set(Object.values(team.starters).flat().map(p => p.slice(p.indexOf(" ") + 1)));
      for (const sub of match.substitutions.filter(s => s.team === match[c.side + "Team" as "homeTeam" | "awayTeam"].name && (s.minute === "HT" ? 45 : parseInt(s.minute, 10)) <= c.at[i])) {
        assert.ok(present.delete(sub.playerOut)); present.add(sub.playerIn);
      }
      assert.deepEqual(new Set(players.map(p => p.name)), present);
    }
  }
  assert.deepEqual(match.substitutions.filter(s => s.team === match.homeTeam.name).map(s => s.minute), ["HT","HT","69'","80'","87'"]);
});
