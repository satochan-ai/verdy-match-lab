import assert from "node:assert/strict";
import test from "node:test";
import { kyotoResult, kyotoFormationPhases } from "../mock/top-kyoto-result.ts";
import { matches, getArchiveMatches, getRecentFinishedMatch } from "../mock/matches.ts";
import { topFixtures } from "./top-fixtures.ts";
import { getUpcomingFixtures } from "./fixture-selectors.ts";
import { verdyRunning, kyotoRunning } from "../match/kyoto-running-data.ts";

test("京都戦は既存IDで一度だけ結果・履歴に入り次戦は天皇杯", () => {
  assert.equal(kyotoResult.id, "sched-kyoto");
  assert.deepEqual([kyotoResult.homeScore, kyotoResult.awayScore], [1, 0]);
  assert.equal(matches.filter(m => m.id === "sched-kyoto").length, 1);
  assert.equal(getArchiveMatches().filter(m => m.id === "sched-kyoto").length, 1);
  assert.equal(getRecentFinishedMatch().id, "sched-kyoto");
  assert.deepEqual(getUpcomingFixtures(topFixtures, new Date("2026-12-06T18:00:00+09:00")).map(f => f.id).slice(0, 3), ["sched-machida-emperor", "sched-gamba-j1", "sched-kashima-away"]);
});
test("公式登録の人数・得点・警告と観戦配置", () => {
  for (const team of [kyotoResult.actualLineups.home, kyotoResult.actualLineups.away]) {
    assert.equal(Object.values(team.starters).flat().length, 11);
    assert.equal(Object.values(team.bench).flat().length, 9);
  }
  assert.deepEqual(kyotoResult.goals.map(g => [g.minute, g.scorer, g.assist]), [["50'", "一美 和成", "溝口 修平"]]);
  assert.deepEqual(kyotoResult.cards.map(c => c.minute), ["36'", "58'", "77'", "84'", "90+1'"]);
  assert.deepEqual(kyotoFormationPhases.away.map(p => p.label), ["開始", "61分", "79分"]);
  assert.deepEqual(kyotoFormationPhases.home[0].lineup.starters.map(p => p.number), [1,18,29,4,22,25,16,10,14,27,33]);
  const final = kyotoFormationPhases.away[2].lineup.starters.map(p => p.number);
  assert.ok(final.includes(5)); assert.ok(!final.includes(25));
  for (const phase of kyotoFormationPhases.away) assert.equal(new Set(phase.lineup.starters.map(p => p.number)).size, 11);
});
test("Football LABの未掲載値は既存系列に含まれない", () => {
  assert.ok([...verdyRunning, ...kyotoRunning].every(m => m.date !== "2026-12-05"));
});
