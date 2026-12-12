import assert from "node:assert/strict";
import test from "node:test";
import { beforeOkayamaResult } from "./u21-okayama-test-fixture.ts";
import { getCategoryDetailHref } from "./category-match-details.ts";
import { getLatestFinishedFixture, getNextFixture, getSeasonHistory, getUpcomingFixtures } from "./fixture-selectors.ts";
import { toU21SeasonHistoryEntry, u21Fixtures as currentU21Fixtures } from "./u21-fixtures.ts";
import { getCategoryLiveFixture } from "../match/category-live-fixture.ts";
import { u21UpcomingMatches } from "../mock/u21.ts";
import {
  u21KobeAwayOfficialLineup as away,
  u21KobeCards as cards,
  u21KobeGoals as goals,
  u21KobeHomeOfficialLineup as home,
  u21KobeMatch as match,
  u21KobeOfficialRecord as record,
  u21KobeStats as stats,
  u21KobeSubstitutions as substitutions,
} from "../mock/u21-kobe-result.ts";

const u21Fixtures = beforeOkayamaResult(currentU21Fixtures).map(f => f.id === "u21-next-8" ? { ...f, status: "scheduled" as const, score: undefined, detailMatchId: undefined } : f);

test("Kobe reuses its fixture ID, shows LAST/history as a loss, removes LIVE and moves NEXT to Nagasaki", () => {
  const id = "u21-next-7";
  const now = new Date("2026-11-29T15:30:00+09:00");
  const planned = u21UpcomingMatches.find(fixture => fixture.id === id)!;
  const fixture = u21Fixtures.find(item => item.id === id)!;
  assert.equal(match.id, planned.id);
  assert.equal(u21Fixtures.filter(item => item.id === id).length, 1);
  assert.equal(fixture.status, "finished");
  assert.deepEqual(fixture.score, { home: 1, away: 3 });
  assert.equal(fixture.isHome, true);
  assert.equal(record.kickoff, "13:03");

  assert.equal(getLatestFinishedFixture(u21Fixtures)?.id, id);
  assert.equal(getSeasonHistory(u21Fixtures)[0].id, id);
  const entry = toU21SeasonHistoryEntry(fixture);
  assert.deepEqual([entry.homeTeamName, entry.awayTeamName, entry.result], ["東京ヴェルディU-21", "U-21ヴィッセル神戸", "loss"]);
  assert.equal(getCategoryDetailHref("u21", entry.detailMatchId), "/u21/matches/u21-next-7");
  assert.equal(getCategoryLiveFixture(u21Fixtures, now), undefined);
  assert.equal(getNextFixture(u21Fixtures, now)?.id, "u21-next-8");
  assert.deepEqual(getUpcomingFixtures(u21Fixtures, now, 5).map(item => item.id), ["u21-next-8", "u21-next-9"]);
});

test("Kobe goals, assists, cards, substitutions and stats match the recorded data", () => {
  let homeScore = 0;
  let awayScore = 0;
  const progression = goals.map(goal => {
    if (goal.team === match.homeTeamName) homeScore++;
    else awayScore++;
    return [goal.minute, goal.scorer, goal.assist, homeScore, awayScore];
  });
  assert.deepEqual(progression, [
    ["2'", "山田 剛綺", undefined, 1, 0],
    ["51'", "濵﨑 健斗", "浦 十藏", 1, 1],
    ["64'", "浦 十藏", "伊藤 湊太", 1, 2],
    ["86'", "浦 十藏", "大西 湊太", 1, 3],
  ]);
  assert.deepEqual([match.homeScore, match.awayScore], [homeScore, awayScore]);
  assert.deepEqual(cards.map(c => [c.team, c.minute, c.player, c.type]), [[match.awayTeamName, "37'", "浅田 連", "yellow"]]);
  assert.equal(substitutions.filter(s => s.team === match.homeTeamName).length, 6);
  assert.equal(substitutions.filter(s => s.team === match.awayTeamName).length, 6);
  assert.deepEqual(substitutions.filter(s => s.minute === "69'").map(s => s.playerIn), ["カマラ シェック セザール", "木下 晴天", "渡邉 春来", "川本 悠祐"]);
  assert.deepEqual(stats.map(({ home, away }) => [home, away]), [[8, 9], [2, 0], [5, 3], [0, 1], [0, 0]]);
});

test("Kobe lineups keep the 4-4-2 positional order and benches", () => {
  assert.deepEqual(Object.values(home.starters).map(group => group.length), [1, 4, 4, 2]);
  assert.deepEqual(Object.values(away.starters).map(group => group.length), [1, 4, 5, 1]);
  assert.equal(home.formation, "4-4-2（観戦メモ）");
  assert.equal(away.formation, undefined);
  assert.deepEqual(home.starters, {
    GK: ["41 中村 圭佑"],
    DF: ["42 今井 健人", "79 井上 竜太", "83 松田 陸", "80 キム ヒョンウ"],
    MF: ["30 川村 楽人", "28 山本 丈偉", "89 食野 壮磨", "24 仲山 獅恩"],
    FW: ["84 山田 剛綺", "38 神田 奏真"],
  });
  assert.deepEqual(away.starters, {
    GK: ["32 ウボング リチャード マンデー"],
    DF: ["42 本間 ジャスティン", "43 山田 海斗", "70 三谷 友浩", "57 入江 羚介"],
    MF: ["33 橋本 陸斗", "63 浅田 連", "38 浦 十藏", "28 濱﨑 健斗", "46 伊藤 湊太"],
    FW: ["53 渡辺 隼斗"],
  });
  assert.equal(Object.values(home.bench).flat().length, 7);
  assert.equal(Object.values(away.bench).flat().length, 7);
});
