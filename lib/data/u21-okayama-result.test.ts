import assert from "node:assert/strict";
import test from "node:test";
import { u21OkayamaMatch as match, u21OkayamaHomeOfficialLineup as home, u21OkayamaAwayOfficialLineup as away, u21OkayamaSubstitutions as subs, u21OkayamaGoals as goals, u21OkayamaReport as report } from "../mock/u21-okayama-result.ts";
import { u21Fixtures, toU21SeasonHistoryEntry } from "./u21-fixtures.ts";
import { getLatestFinishedFixture, getNextFixture } from "./fixture-selectors.ts";
import { getCategoryDetailHref } from "./category-match-details.ts";
import { validateFixtures } from "./fixture-validation.ts";

test("岡山戦を既存IDで結果と履歴に反映し、時刻未定の浦和戦を次戦にする", () => {
  assert.deepEqual(validateFixtures(u21Fixtures), []);
  assert.equal(u21Fixtures.filter(f => f.id === match.id).length, 1);
  const fixture = u21Fixtures.find(f => f.id === match.id)!;
  assert.equal(getLatestFinishedFixture(u21Fixtures)?.id, match.id);
  assert.deepEqual(fixture.score, { home: 2, away: 2 });
  assert.equal(toU21SeasonHistoryEntry(fixture).result, "draw");
  assert.equal(getCategoryDetailHref("u21", fixture.detailMatchId), "/u21/matches/u21-next-9");
  const next = getNextFixture(u21Fixtures, new Date("2026-12-12T17:00:00+09:00"))!;
  assert.equal(next.opponentName, "U-21浦和レッズ");
  assert.equal(next.kickoffDate, "2027-02-13");
  assert.equal(next.kickoffStatus, "tbd");
  assert.equal(next.kickoffAt, undefined);
});

test("観戦情報の3フェーズは11人、左右順、背番号と登録した交代に一致", () => {
  const phases = home.formationPhases!.phases;
  assert.deepEqual(phases.map(p => [p.label,p.formation]), [["開始","3-4-2-1"],["73分","4-2-3-1"],["82分","4-2-3-1"]]);
  assert.deepEqual(phases.map(p => p.rows), [
    [[41],[86,28,85],[30,90,42,88],[97,87],[51]],
    [[41],[42,28,85,88],[90,87],[30,98,97],[51]],
    [[41],[42,28,85,88],[90,87],[30,98,93],[51]],
  ]);
  const roster = new Map([...Object.values(home.starters).flat(), ...Object.values(home.bench).flat()].map(p => { const [n,...name] = p.split(" "); return [Number(n),name.join(" ")] as const; }));
  assert.equal(roster.size, 16);
  for (const [index,phase] of phases.entries()) {
    const nums = phase.rows.flat();
    assert.equal(nums.length, 11);
    assert.equal(new Set(nums).size, 11);
    assert.ok(nums.every(n => roster.has(n)));
    const names = new Set(nums.map(n => roster.get(n)!));
    if (index === 0) assert.deepEqual(names, new Set(Object.values(home.starters).flat().map(p => p.split(" ").slice(1).join(" "))));
    else {
      const previous = new Set(phases[index-1].rows.flat().map(n => roster.get(n)!));
      const sub = subs.find(s => s.team === match.homeTeamName && s.minute === phase.label.replace("分", "'"))!;
      assert.ok(previous.delete(sub.playerOut)); previous.add(sub.playerIn);
      assert.deepEqual(names, previous);
    }
  }
  assert.equal(away.formationPhases, undefined);
  assert.equal(Object.values(home.bench).flat().length, 5);
  assert.equal(Object.values(away.bench).flat().length, 6);
});

test("得点と観戦情報、DAZN集計の出典を区別する", () => {
  assert.deepEqual(goals.map(g => g.minute), ["9'","45+5'","52'","63'"]);
  assert.ok(goals.every(g => !g.assist));
  assert.match(report.stats.note!, /DAZN放送画面/);
  assert.match(report.review.paragraphs.join(" "), /アシストは未確認/);
  assert.match(report.review.editorialView, /変更前の63分/);
});
