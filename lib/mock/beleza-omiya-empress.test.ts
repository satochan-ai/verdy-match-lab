import assert from "node:assert/strict";
import test from "node:test";
import { belezaFixtures, toBelezaSeasonHistoryEntry } from "../data/beleza-fixtures.ts";
import { getNextFixture } from "../data/fixture-selectors.ts";
import { validateFixtures } from "../data/fixture-validation.ts";
import { omiyaEmpressMatch as match, omiyaEmpressSubstitutions as subs, omiyaEmpressOpponentLineup as home, omiyaEmpressBelezaLineup as away, omiyaEmpressCards as cards } from "./beleza-omiya-empress.ts";

test("準々決勝は1-1、PK戦敗退として履歴へ入り、千葉戦が次戦", () => {
  assert.deepEqual(validateFixtures(belezaFixtures), []);
  const fixture = belezaFixtures.find(f => f.id === match.id)!;
  assert.deepEqual([fixture.status, fixture.score, fixture.detailMatchId], ["finished", {home:1,away:1}, match.id]);
  assert.deepEqual([toBelezaSeasonHistoryEntry(fixture).result, toBelezaSeasonHistoryEntry(fixture).penaltyLabel], ["loss", "PK 3-2"]);
  const next = getNextFixture(belezaFixtures,new Date("2026-12-20T12:00:00+09:00"))!;
  assert.deepEqual([next.id,next.kickoffAt,next.broadcast], ["beleza-league-2026-12","2027-02-06T14:00:00+09:00","DAZN"]);
  assert.equal(belezaFixtures.filter(f => f.kickoffAt?.startsWith("2027-")).length,13);
  assert.equal(belezaFixtures.find(f => f.id === "beleza-league-2026-17")?.venue,"平和堂ＨＡＴＯスタジアム");
  assert.deepEqual(cards.map(c => [c.team,c.minute]),[[match.homeTeamName,"42'"]]);
});
test("JFAの先発・控え・交代が整合し配置は未確認", () => {
  for (const [lineup,team] of [[home,match.homeTeamName],[away,match.awayTeamName]] as const) {
    assert.equal(lineup.formation,undefined);
    const active=new Set(Object.values(lineup.starters).flat().map(p=>p.replace(/^\d+ /,"").replace(" (Cap.)","")));
    const bench=new Set(Object.values(lineup.bench).flat().map(p=>p.replace(/^\d+ /,"")));
    assert.equal(active.size,11); assert.equal(bench.size,9);
    for(const sub of subs.filter(s=>s.team===team)){assert.ok(active.delete(sub.playerOut),sub.playerOut); assert.ok(bench.delete(sub.playerIn),sub.playerIn); active.add(sub.playerIn); assert.equal(active.size,11);}
  }
});
