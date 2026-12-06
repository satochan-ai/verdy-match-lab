import assert from "node:assert/strict";
import test from "node:test";
import { belezaFixtures, toBelezaSeasonHistoryEntry } from "../data/beleza-fixtures.ts";
import { getLatestFinishedFixture, getNextFixture, getSeasonHistory } from "../data/fixture-selectors.ts";
import { getCategoryDetailHref } from "../data/category-match-details.ts";
import { empressCerezoMatch as match, empressCerezoHalfScores as halves, empressCerezoGoals as goals, empressCerezoCards as cards, empressCerezoSubstitutions as subs, empressCerezoBelezaLineup as beleza, empressCerezoOpponentLineup as opponent, empressCerezoOfficialRecord as record, empressCerezoStats as stats } from "./beleza-cerezo-empress.ts";

test("皇后杯3回戦の結果と準々決勝が正しい順序で表示される", () => {
  const fixture = getLatestFinishedFixture(belezaFixtures)!;
  assert.equal(fixture.id, match.id);
  assert.deepEqual(fixture.score, { home: 1, away: 2 });
  assert.equal(toBelezaSeasonHistoryEntry(fixture).result, "win");
  assert.equal(toBelezaSeasonHistoryEntry(fixture).round, "皇后杯 3回戦");
  assert.equal(getSeasonHistory(belezaFixtures).filter(f => f.id === match.id).length, 1);
  assert.equal(getCategoryDetailHref("beleza", fixture.detailMatchId), "/beleza/matches/beleza-empress-2026-3");
  const next = getNextFixture(belezaFixtures, new Date("2026-12-07T12:00:00+09:00"))!;
  assert.deepEqual([next.id, next.opponentName, next.kickoffAt, next.venue], ["beleza-empress-2026-qf", "RB大宮アルディージャWOMEN", "2026-12-13T14:30:00+09:00", "三木総合防災公園陸上競技場"]);
});
test("公式記録の選手・交代・得点・警告・観衆を保持し配置を推測しない", () => {
  assert.deepEqual(halves, { firstHalf: "1-0", secondHalf: "0-1" });
  assert.deepEqual(goals.map(g => [g.minute,g.scorer]), [["28'", "荻久保 優里"], ["71'", "塩越 柚歩"], ["107'", "氏原 里穂菜"]]);
  assert.deepEqual(cards.map(c => [c.minute,c.player]), [["31'", "宝田 沙織"], ["62'", "眞城 美春"]]);
  assert.deepEqual(stats.map(([label,h,a]) => [label,h,a]), [["シュート",6,14],["CK",2,3],["直接FK",10,12],["間接FK",0,1],["オフサイドによる間接FK",0,1],["PK",0,0]]);
  assert.equal(record.attendance, 301);
  assert.equal(record.sourceUrl, "https://www.jfa.jp/match/empressscup_2026/schedule_result/pdf/m36.pdf");
  assert.equal(subs.length, 12);
  for (const [lineup,team] of [[beleza,match.awayTeamName], [opponent,match.homeTeamName]] as const) {
    assert.equal(lineup.formation, undefined);
    const active = new Set(Object.values(lineup.starters).flat().map(p => p.replace(/^\d+ /, "").replace(" (Cap.)", "")));
    const bench = new Set(Object.values(lineup.bench).flat().map(p => p.replace(/^\d+ /, "")));
    assert.equal(active.size, 11); assert.equal(bench.size, 9);
    for (const sub of subs.filter(s => s.team === team)) { assert.ok(active.delete(sub.playerOut),sub.playerOut); assert.ok(bench.delete(sub.playerIn),sub.playerIn); active.add(sub.playerIn); assert.equal(active.size,11); }
  }
  assert.equal(subs.filter(s => s.minute === "71'").length,2);
  assert.equal(subs.filter(s => s.minute === "81'").length,2);
  assert.equal(subs.filter(s => s.minute === "110'").length,2);
});
