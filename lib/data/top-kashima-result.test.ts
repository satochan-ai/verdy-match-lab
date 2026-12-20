import assert from "node:assert/strict";
import test from "node:test";
import { kashimaResult as match, kashimaFormationPhases as phases } from "../mock/top-kashima-result.ts";
import { matches, getRecentFinishedMatch } from "../mock/matches.ts";
import { topFixtures } from "./top-fixtures.ts";
import { getNextFixture } from "./fixture-selectors.ts";

test("鹿島の結果は既存IDで一度だけ登録され、次戦は浦和", () => {
  assert.equal(matches.filter(m => m.id === match.id).length, 1);
  assert.equal(getRecentFinishedMatch().id, match.id);
  assert.deepEqual([match.homeScore, match.awayScore, match.officialRecord.kickoff, match.officialRecord.attendance], [2,1,"15:03",56436]);
  const next = getNextFixture(topFixtures, new Date("2026-12-20T12:00:00+09:00"))!;
  assert.deepEqual([next.id, next.kickoffAt, next.isHome, next.venue], ["sched-urawa-2027", "2027-02-14T14:00:00+09:00", true, "ＭＵＦＧスタジアム"]);
});
test("8フェーズは人数、背番号、左右順、交代記録と一致する", () => {
  const cases = [
    { side: "away" as const, times: [0,46,56,77], expected: [[1,40,29,4,22,24,16,10,14,9,71],[1,40,29,15,22,24,16,10,14,9,71],[1,40,29,15,22,19,16,10,14,33,27],[1,40,29,15,22,19,16,10,11,33,27]] },
    { side: "home" as const, times: [0,66,82,91], expected: [[1,7,35,55,37,27,6,10,18,30,9],[1,7,35,55,37,27,6,8,77,24,9],[1,7,35,55,37,34,6,8,77,24,9],[1,7,35,55,23,34,6,8,77,24,9]] },
  ];
  for (const c of cases) for (const [index, phase] of phases[c.side].entries()) {
    const players = phase.lineup.starters;
    assert.deepEqual(players.map(p => p.number), c.expected[index]);
    assert.equal(players.length, 11); assert.equal(new Set(players.map(p => p.number)).size, 11);
    const lineup = match.actualLineups[c.side];
    assert.equal(Object.values(lineup.starters).flat().length,11); assert.equal(Object.values(lineup.bench).flat().length,9);
    const active = new Set(Object.values(lineup.starters).flat().map(p => p.slice(p.indexOf(" ")+1)));
    const team = c.side === "home" ? match.homeTeam.name : match.awayTeam.name;
    for (const sub of match.substitutions.filter(s => s.team === team && (s.minute === "90+1'" ? 91 : parseInt(s.minute,10)) <= c.times[index])) { assert.ok(active.delete(sub.playerOut)); assert.ok(!active.has(sub.playerIn)); active.add(sub.playerIn); }
    assert.deepEqual(new Set(players.map(p => p.name)), active);
  }
});
