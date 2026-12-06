import assert from "node:assert/strict";
import test from "node:test";
import { getCategoryDetailHref } from "./category-match-details.ts";
import { getLatestFinishedFixture, getNextFixture } from "./fixture-selectors.ts";
import { toU21SeasonHistoryEntry, u21Fixtures } from "./u21-fixtures.ts";
import { u21NagasakiMatch as match, u21NagasakiHomeOfficialLineup as home, u21NagasakiAwayOfficialLineup as away, u21NagasakiGoals as goals, u21NagasakiSubstitutions as subs, u21NagasakiCards as cards, u21NagasakiOfficialRecord as record, u21NagasakiReport as report } from "../mock/u21-nagasaki-result.ts";

test("長崎戦を結果と履歴に反映し、次戦を岡山にする", () => {
  const fixture = u21Fixtures.find(f => f.id === match.id)!;
  assert.equal(getLatestFinishedFixture(u21Fixtures)?.id, match.id);
  assert.deepEqual(fixture.score, { home: 1, away: 2 });
  assert.equal(toU21SeasonHistoryEntry(fixture).result, "win");
  assert.equal(getCategoryDetailHref("u21", fixture.detailMatchId), "/u21/matches/u21-next-8");
  const next = getNextFixture(u21Fixtures, new Date("2026-12-06T17:00:00+09:00"))!;
  assert.equal(next.id, "u21-next-9");
  assert.equal(next.venue, "AGFフィールド");
  assert.equal(next.kickoffAt, "2026-12-12T13:00:00+09:00");
});
test("公式記録の得点・選手・交代・警告・スタッツを保持する", () => {
  assert.deepEqual(goals.map(g => [g.minute, g.scorer]), [["23'", "大藤 颯太"], ["32'", "エドゥアルド"], ["86'", "大藤 颯太"]]);
  assert.equal(record.attendance, 1259);
  assert.deepEqual(report.stats.rows.map(s => [s.home, s.away]), [[17,8],[6,4],[12,17],[1,2],[0,0]]);
  assert.equal(cards.length, 3);
  for (const [team, lineup] of [[match.homeTeamName, home], [match.awayTeamName, away]] as const) {
    const active = new Set(Object.values(lineup.starters).flat().map(p => p.replace(/^\d+ /, "")));
    const bench = new Set(Object.values(lineup.bench).flat().map(p => p.replace(/^\d+ /, "")));
    assert.equal(active.size, 11);
    for (const sub of subs.filter(s => s.team === team)) {
      assert.ok(active.delete(sub.playerOut));
      assert.ok(bench.delete(sub.playerIn));
      active.add(sub.playerIn);
      assert.equal(active.size, 11);
    }
  }
  assert.equal(subs.length, 9);
  assert.equal(home.formationPhases, undefined);
  assert.equal(away.formationPhases, undefined);
});
