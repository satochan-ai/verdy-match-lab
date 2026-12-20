import assert from "node:assert/strict";
import test from "node:test";
import { gambaResult as match, gambaFormationPhases as phases } from "../mock/top-gamba-result.ts";
import { matches, getArchiveMatches, getRecentFinishedMatch } from "../mock/matches.ts";
import { topFixtures } from "./top-fixtures.ts";
import { getUpcomingFixtures } from "./fixture-selectors.ts";

test("結果と日程は同じIDで一度だけ登録し、次戦は鹿島", () => {
  assert.equal(match.id, "sched-gamba-j1");
  assert.deepEqual([match.homeScore, match.awayScore], [1, 0]);
  assert.equal(match.officialRecord.attendance, 29114);
  assert.equal(match.officialRecord.kickoff, "16:03");
  assert.equal(match.officialRecord.referee, "木村 博之");
  assert.equal(match.matchStats.away.shots, 13);
  assert.ok(match.goals.every(g => !("assist" in g)));
  assert.equal(matches.filter(m => m.id === match.id).length, 1);
  assert.equal(getArchiveMatches().filter(m => m.id === match.id).length, 1);
  assert.equal(getRecentFinishedMatch().id, "sched-kashima-away");
  const next = getUpcomingFixtures(topFixtures, new Date("2026-12-20T00:00:00+09:00"))[0];
  assert.deepEqual([next.id, next.kickoffAt, next.venue], ["sched-urawa-2027", "2027-02-14T14:00:00+09:00", "ＭＵＦＧスタジアム"]);
  for (const team of [match.actualLineups.home, match.actualLineups.away]) {
    assert.equal(Object.values(team.starters).flat().length, 11);
    assert.equal(Object.values(team.bench).flat().length, 9);
  }
});
test("9フェーズの左右・人数・重複・交代の整合性", () => {
  const cases = [
    { side: "away" as const, times: [0,56,62,70,82], labels: ["開始","56分","62分","70分","82分"], expected: [
      [1,18,29,4,22,25,16,10,14,27,33], [1,18,29,4,22,25,16,10,40,27,9], [1,18,29,4,22,40,16,10,25,27,9],
      [1,18,29,4,22,40,10,8,25,11,9], [1,18,29,4,22,40,10,8,11,9,45],
    ] },
    { side: "home" as const, times: [0,56,64,88], labels: ["開始","56分","64分","88分"], expected: [
      [22,47,4,19,28,78,13,8,35,17,23], [22,21,4,19,28,78,13,35,11,17,23],
      [22,21,4,19,28,16,13,17,11,15,23], [22,21,4,19,28,16,13,17,10,15,11],
    ] },
  ];
  for (const c of cases) {
    assert.deepEqual(phases[c.side].map(p => p.label), c.labels);
    for (const [i, phase] of phases[c.side].entries()) {
      const players = phase.lineup.starters;
      assert.deepEqual(players.map(p => p.number), c.expected[i]);
      assert.equal(players.length, 11);
      assert.equal(new Set(players.map(p => p.number)).size, 11);
      const present = new Set(Object.values(match.actualLineups[c.side].starters).flat().map(p => p.slice(p.indexOf(" ") + 1)));
      const team = c.side === "home" ? match.homeTeam.name : match.awayTeam.name;
      for (const sub of match.substitutions.filter(s => s.team === team && parseInt(s.minute, 10) <= c.times[i])) {
        assert.ok(present.delete(sub.playerOut)); assert.ok(!present.has(sub.playerIn)); present.add(sub.playerIn);
      }
      assert.deepEqual(new Set(players.map(p => p.name)), present);
    }
  }
});
