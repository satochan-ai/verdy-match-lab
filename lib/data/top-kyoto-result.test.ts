import assert from "node:assert/strict";
import test from "node:test";
import { kyotoResult, kyotoFormationPhases } from "../mock/top-kyoto-result.ts";
import { matches, getArchiveMatches, getRecentFinishedMatch } from "../mock/matches.ts";
import { beforeMachidaEmperorResult } from "./top-nagoya-test-fixture.ts";
import { topFixtures } from "./top-fixtures.ts";
import { getUpcomingFixtures } from "./fixture-selectors.ts";
import { verdyRunning, kyotoRunning } from "../match/kyoto-running-data.ts";

test("京都戦は既存IDで一度だけ結果・履歴に入り次戦は天皇杯", () => {
  assert.equal(kyotoResult.id, "sched-kyoto");
  assert.deepEqual([kyotoResult.homeScore, kyotoResult.awayScore], [1, 0]);
  assert.equal(matches.filter(m => m.id === "sched-kyoto").length, 1);
  assert.equal(getArchiveMatches().filter(m => m.id === "sched-kyoto").length, 1);
  assert.equal(getRecentFinishedMatch().id, "sched-machida-emperor");
  assert.deepEqual(getUpcomingFixtures(beforeMachidaEmperorResult(topFixtures), new Date("2026-12-06T18:00:00+09:00")).map(f => f.id).slice(0, 3), ["sched-machida-emperor", "sched-gamba-j1", "sched-kashima-away"]);
});
test("公式登録の人数・得点・警告と観戦配置", () => {
  for (const team of [kyotoResult.actualLineups.home, kyotoResult.actualLineups.away]) {
    assert.equal(Object.values(team.starters).flat().length, 11);
    assert.equal(Object.values(team.bench).flat().length, 9);
  }
  assert.deepEqual(kyotoResult.goals.map(g => [g.minute, g.scorer, g.assist]), [["50'", "一美 和成", "溝口 修平"]]);
  assert.deepEqual(kyotoResult.cards.map(c => c.minute), ["36'", "58'", "77'", "84'", "90+1'"]);
  const numbers = (side: "home" | "away", index: number, lengths: number[]) => {
    const players = kyotoFormationPhases[side][index].lineup.starters.map(p => p.number);
    let offset = 0;
    return lengths.map(length => { const row = players.slice(offset, offset + length); offset += length; return row; });
  };
  assert.deepEqual(kyotoFormationPhases.home.map(p => p.label), ["開始", "66分", "74分"]);
  assert.deepEqual(numbers("home", 0, [1, 4, 4, 2]), [[1], [18, 29, 4, 22], [25, 16, 10, 14], [27, 33]]);
  assert.deepEqual(numbers("home", 1, [1, 4, 4, 2]), [[1], [18, 29, 4, 22], [25, 16, 10, 14], [27, 9]]);
  assert.deepEqual(numbers("home", 2, [1, 4, 4, 2]), [[1], [18, 29, 4, 15], [25, 8, 10, 14], [13, 9]]);
  for (const phase of kyotoFormationPhases.home) {
    assert.equal(phase.lineup.formation, "4-4-2");
    assert.equal(phase.lineup.starters.length, 11);
    assert.equal(new Set(phase.lineup.starters.map(p => p.number)).size, 11);
    const at = phase.label === "開始" ? 0 : Number.parseInt(phase.label, 10);
    const expected = new Set(Object.values(kyotoResult.actualLineups.home.starters).flat().map(p => p.slice(p.indexOf(" ") + 1)));
    for (const substitution of kyotoResult.substitutions.filter(s => s.team === kyotoResult.homeTeam.name && Number.parseInt(s.minute, 10) <= at)) {
      assert.ok(expected.delete(substitution.playerOut));
      expected.add(substitution.playerIn);
    }
    assert.deepEqual(new Set(phase.lineup.starters.map(p => p.name)), expected);
  }
  assert.deepEqual(kyotoFormationPhases.away.map(p => p.label), ["開始", "61分", "79分", "88分"]);
  assert.deepEqual(numbers("away", 0, [1, 3, 4, 2, 1]), [[90], [62, 50, 5], [48, 6, 24, 44], [23, 77], [9]]);
  assert.deepEqual(numbers("away", 1, [1, 3, 4, 2, 1]), [[90], [62, 50, 5], [77, 6, 24, 44], [7, 9], [93]]);
  assert.deepEqual(numbers("away", 2, [1, 3, 4, 2, 1]), [[90], [62, 50, 5], [60, 6, 10, 77], [7, 9], [93]]);
  assert.deepEqual(numbers("away", 3, [1, 3, 4, 2, 1]), [[90], [62, 50, 25], [60, 6, 10, 77], [7, 9], [93]]);
  for (const phase of kyotoFormationPhases.away) {
    assert.equal(phase.lineup.formation, "3-4-2-1");
    assert.equal(phase.lineup.starters.length, 11);
    assert.equal(new Set(phase.lineup.starters.map(p => p.number)).size, 11);
    const at = phase.label === "開始" ? 0 : Number.parseInt(phase.label, 10);
    const expected = new Set(Object.values(kyotoResult.actualLineups.away.starters).flat().map(p => p.slice(p.indexOf(" ") + 1)));
    for (const substitution of kyotoResult.substitutions.filter(s => s.team === kyotoResult.awayTeam.name && Number.parseInt(s.minute, 10) <= at)) {
      assert.ok(expected.delete(substitution.playerOut));
      expected.add(substitution.playerIn);
    }
    assert.deepEqual(new Set(phase.lineup.starters.map(p => p.name)), expected);
  }
});
test("Football LABの未掲載値は既存系列に含まれない", () => {
  assert.ok([...verdyRunning, ...kyotoRunning].every(m => m.date !== "2026-12-05"));
});
