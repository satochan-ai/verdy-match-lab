import assert from "node:assert/strict";
import test from "node:test";
import { getCategoryDetailHref } from "./category-match-details.ts";
import { getLatestFinishedFixture, getNextFixture } from "./fixture-selectors.ts";
import { toU21SeasonHistoryEntry, u21Fixtures as currentU21Fixtures } from "./u21-fixtures.ts";
import { beforeOkayamaResult } from "./u21-okayama-test-fixture.ts";
const u21Fixtures = beforeOkayamaResult(currentU21Fixtures);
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

});


test("観戦記録の全配置は左右順と公式交代に一致する", () => {
  const expected = [
    [home, match.homeTeamName, ["開始", "34分", "46分", "68分", "84分", "90+6分"], [
      [[13],[5,4,3],[8,7,6,2],[18,10],[9]], [[13],[5,15,3],[8,7,6,2],[18,10],[9]],
      [[13],[5,15,3],[8,7,6,16],[18,10],[9]], [[13],[19,15,3],[11,7,6,16],[18,10],[9]],
      [[13],[19,15,3],[11,14,6,16],[18,10],[9]], [[13],[19,15,3],[17,14,6,16],[18,10],[9]],
    ]],
    [away, match.awayTeamName, ["開始", "79分", "87分", "90+6分"], [
      [[41],[86,28,85],[30,90,42,88],[24,38],[51]], [[41],[86,28,85],[30,87,42,88],[24,38],[51]],
      [[41],[86,28,85],[30,87,42,97],[24,38],[51]], [[41],[86,28,98],[30,87,42,97],[24,38],[51]],
    ]],
  ] as const;
  for (const [lineup, team, labels, rows] of expected) {
    const phases = lineup.formationPhases!.phases;
    assert.deepEqual(phases.map(p => p.label), labels);
    const roster = new Map([...Object.values(lineup.starters).flat(), ...Object.values(lineup.bench).flat()].map(p => { const [n, ...name] = p.split(" "); return [Number(n), name.join(" ")] as const; }));
    assert.equal(roster.size, Object.values(lineup.starters).flat().length + Object.values(lineup.bench).flat().length);
    for (const [index, phase] of phases.entries()) {
      assert.equal(phase.formation, "3-4-2-1");
      assert.deepEqual(phase.rows, rows[index]);
      const players = phase.rows.flat();
      assert.equal(players.length, 11);
      assert.equal(new Set(players).size, 11);
      assert.ok(players.every(n => roster.has(n)));
      if (index === 0) { assert.deepEqual(new Set(players), new Set(Object.values(lineup.starters).flat().map(p => Number(p.split(" ")[0])))); continue; }
      const previous = phases[index - 1].rows.flat();
      const changes = subs.filter(s => s.team === team && s.minute.replace("'", "").replace("+", "+") === phase.label.replace("分", ""));
      assert.ok(changes.length > 0, phase.label);
      const expectedNames = previous.map(n => roster.get(n)!);
      for (const change of changes) {
        const pos = expectedNames.indexOf(change.playerOut);
        assert.notEqual(pos, -1);
        expectedNames[pos] = change.playerIn;
      }
      assert.deepEqual(players.map(n => roster.get(n)), expectedNames);
    }
  }
  assert.equal(home.formationPhases!.phases[0].rows[2][0], 8);
  assert.equal(away.formationPhases!.phases[0].rows[0][0], 41);
});
